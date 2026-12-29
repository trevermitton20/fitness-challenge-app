# Fitness Challenge — ongoing + optional 16-week campaign

A mobile-first, installable Progressive Web App (PWA). It runs as a standalone Home Screen app on iPhone and stores each person's records locally on their own device.

## What's included
- Ongoing challenge with no fixed end date, or an optional 16-week / 112-day campaign.
- Daily check-ins and a calendar that grows with an ongoing challenge.
- Choose nutrition tracking: calories, protein, intermittent fasting, combinations, or no nutrition target. Calories are not required when the selected mode does not use them.
- Daily 30-minute exercise target, workout completion, and a library of 30-minute beginner/intermediate/advanced workouts across strength, cardio, flexibility, walking, and recovery.
- Custom nutrition and lifestyle goals with daily, weekly, or one-time frequency; numeric targets; progress controls; and completion history.
- Quick-create weekly eating-out limit (defaults to no more than 3 restaurant/takeout meals per week). Tap “Log one” after each time eating out; the weekly count resets automatically.
- Food diary with calories, protein, carbs, and fat; meal photo estimates; USDA food search.
- Waist measurements, progress summaries, JSON backup export/import, and offline caching after the first successful load.

## Deploy to Netlify
The food photo and USDA search features use a Netlify serverless function. A static-only upload will not deploy that function.

1. Extract this ZIP and open a terminal in the `16-week-fitness-challenge` folder.
2. Install Netlify CLI if needed: `npm install -g netlify-cli`.
3. Link this folder to the existing Netlify site, or import it as a new site. For the existing site, use `netlify link` and select the site already hosting your app.
4. Deploy with `netlify deploy --prod`.
5. In Netlify site environment variables, set `OPENAI_API_KEY` to your OpenAI API key. The photo model defaults to `gpt-4o-mini`; optionally set `OPENAI_VISION_MODEL` to another vision-capable model available to your API account.
6. Optionally set `USDA_API_KEY` for a USDA FoodData Central API key. Without it, the function uses USDA's low-limit `DEMO_KEY`.
7. Redeploy after changing environment variables.

Never paste API keys into the app's HTML, chat, or a public repository. OpenAI API usage is billed separately from a ChatGPT subscription. Photo uploads are sent to the AI service only when the user taps Analyze meal photo.

## Install and share with family
1. Open the deployed HTTPS address in Safari on iPhone.
2. Tap Share -> Add to Home Screen. Enable “Open as Web App” if that option appears.
3. Share the same website address with family members; each person adds their own Home Screen copy.

Every person's logs, goals, food diary, and measurements are stored locally on their device. There is no shared family dashboard and users cannot see one another's progress. Export a backup before changing phones or clearing Safari website data. Import the backup on the new device to restore it.

## Apple Health / Fitness integration limitation
This PWA cannot directly read Apple Health or Apple Fitness data because iOS HealthKit access is restricted to native iOS apps with explicit Health permissions. Automatic steps, workout, active-calorie, and exercise-minute sync requires a native iPhone app/companion with HealthKit integration; it is not included in this web-app package. The app supports manual workout completion and exercise-minute tracking in the meantime.

## Nutrition estimates
Photo-based portion and nutrition values are estimates. Camera angle, hidden ingredients, cooking oils, sauces, and serving sizes can cause meaningful errors. Review and adjust values before saving. USDA foods vary by preparation and brand; verify package labels when possible.

## Data compatibility
This release migrates data from the earlier `fitnessChallenge16w_v1` browser storage key the first time it opens, then saves future changes under the v2 key. Existing device-local records should remain on that same browser/device. Do not clear site data during the update. The service-worker cache has been versioned so the updated app files are fetched after deployment.
