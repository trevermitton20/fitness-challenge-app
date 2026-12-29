
function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store'
    }
  });
}

function nutrient(food, id) {
  const n = (food.foodNutrients || []).find(
    x => Number(x.nutrientId ?? x.nutrient?.id) === id
  );
  return Number(n?.value ?? n?.amount ?? 0);
}

export async function onRequest({ request, env }) {
  try {
    const url = new URL(request.url);
    const action = url.searchParams.get('action');

    if (action === 'search') {
      const q = (url.searchParams.get('q') || '').trim();
      if (!q) return json(400, { error: 'Enter a food to search for.' });

      const key = env.USDA_API_KEY || 'DEMO_KEY';
      const response = await fetch(
        'https://api.nal.usda.gov/fdc/v1/foods/search?api_key=' + encodeURIComponent(key),
        {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            query: q,
            pageSize: 12,
            dataType: ['Foundation', 'SR Legacy', 'Branded']
          })
        }
      );

      const result = await response.json();
      if (!response.ok) {
        return json(response.status, { error: result.message || 'USDA food search failed.' });
      }

      const foods = (result.foods || []).map(f => ({
        name: f.description || f.lowercaseDescription || 'Food',
        brand: f.brandName || f.brandOwner || '',
        dataType: f.dataType || 'USDA',
        fdcId: f.fdcId,
        grams: 100,
        calories: nutrient(f, 1008),
        protein: nutrient(f, 1003),
        carbs: nutrient(f, 1005),
        fat: nutrient(f, 1004),
        per100g: {
          calories: nutrient(f, 1008),
          protein: nutrient(f, 1003),
          carbs: nutrient(f, 1005),
          fat: nutrient(f, 1004)
        },
        basis: '100 g'
      }));

      return json(200, { foods });
    }

    if (action === 'photo') {
      if (request.method !== 'POST') {
        return json(405, { error: 'Use POST for photo analysis.' });
      }

      const apiKey = env.OPENAI_API_KEY;
      if (!apiKey) {
        return json(503, {
          error: 'Photo analysis is not configured. Add OPENAI_API_KEY as a Cloudflare Pages secret and redeploy.'
        });
      }

      const payload = await request.json();
      if (typeof payload.image !== 'string' || !payload.image.startsWith('data:image/')) {
        return json(400, { error: 'A meal photo is required.' });
      }

      const model = env.OPENAI_VISION_MODEL || 'gpt-4o-mini';
      const ai = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model,
          temperature: 0.2,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: 'Estimate visible food in a meal photo. Return JSON only with keys notes (string) and items (array). Each item must have name, grams, calories, protein, carbs, fat. Estimate realistic edible portions and nutrition; do not claim precision. If uncertain, say so in notes.'
            },
            {
              role: 'user',
              content: [
                {
                  type: 'text',
                  text: 'Identify the foods and estimate total edible portions and nutrition per item. Use grams and kcal.'
                },
                {
                  type: 'image_url',
                  image_url: { url: payload.image, detail: 'high' }
                }
              ]
            }
          ]
        })
      });

      const out = await ai.json();
      if (!ai.ok) {
        return json(ai.status, { error: out.error?.message || 'AI photo analysis failed.' });
      }

      const content = out.choices?.[0]?.message?.content || '{}';
      let parsed;
      try {
        parsed = JSON.parse(content);
      } catch {
        return json(502, { error: 'The AI returned an unreadable estimate. Please try again.' });
      }

      const items = Array.isArray(parsed.items) ? parsed.items.map(x => ({
        name: String(x.name || 'Food item'),
        grams: Math.max(0, Number(x.grams) || 0),
        calories: Math.max(0, Number(x.calories) || 0),
        protein: Math.max(0, Number(x.protein) || 0),
        carbs: Math.max(0, Number(x.carbs) || 0),
        fat: Math.max(0, Number(x.fat) || 0)
      })) : [];

      return json(200, {
        notes: String(parsed.notes || 'Nutrition values are estimates. Review portions before saving.'),
        items
      });
    }

    return json(400, { error: 'Unknown food API action.' });
  } catch (error) {
    return json(500, { error: error?.message || 'Unexpected server error.' });
  }
}
