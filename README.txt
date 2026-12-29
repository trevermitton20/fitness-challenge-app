# Fitness Challenge — Cloudflare Pages Edition

A mobile-first, installable Progressive Web App (PWA). It runs as a standalone Home Screen app on iPhone and stores each person's records locally on their own device.

## What's included
- Ongoing challenge with no fixed end date, or an optional 16-week / 112-day campaign.
- Daily check-ins and a calendar that grows with an ongoing challenge.
- Choose nutrition tracking: calories, protein, intermittent fasting, combinations, or no nutrition target. A fasting target is only requested when the selected mode includes intermittent fasting; otherwise that field is hidden and disabled.
- Daily 30-minute exercise target, workout completion, and a library of 30-minute beginner/intermediate/advanced workouts across strength, cardio, flexibility, walking, and recovery.
- Custom nutrition and lifestyle goals with daily, weekly, or one-time frequency; numeric targets; progress controls; and completion history.
- Quick-create weekly eating-out limit (defaults to no more than 3 restaurant/takeout meals per week). Tap “Log one” after each time eating out; the weekly count resets automatically.
- Food diary with calories, protein, carbs, and fat; meal photo estimates; USDA food search.
- Uploaded Camp Hope background image, waist measurements, progress summaries, JSON backup export/import, and offline caching after first successful load.

## Deploy to Cloudflare Pages (includes the API functions)

This project uses Cloudflare Pages Functions in `functions/api/food-api.js`. Do not use a static-only drag-and-drop upload: it will publish the page but omit the server-side food API. Deploy with Wrangler so the `functions` directory is bundled.

1. Create a free Cloudflare account at https://dash.cloudflare.com/sign-up.
2. Install Node.js on your computer if it is not already installed.
3. Open a terminal in the extracted `16-week-fitness-challenge` folder.
4. Install Wrangler: `npm install -g wrangler`.
5. Sign in: `wrangler login`.
6. Create a Pages project once (choose a project name, e.g. `fitness-challenge-app`) in Cloudflare Dashboard > Workers & Pages > Create > Pages, or let the first deployment prompt you to create it.
7. Deploy from this folder: `wrangler pages deploy . --project-name fitness-challenge-app`.
8. In Cloudflare Dashboard > Workers & Pages > your Pages project > Settings > Variables and Secrets, add:
   - `OPENAI_API_KEY` as an encrypted secret (required for meal photo analysis).
   - `USDA_API_KEY` as an encrypted secret (optional; without it, USDA search uses the low-limit DEMO_KEY).
   - `OPENAI_VISION_MODEL` as a plain-text variable only if you want to override the default `gpt-4o-mini` model.
9. Add the variables/secrets for both Production and Preview environments if you intend to use preview deployments. Redeploy after adding or changing them: `wrangler pages deploy . --project-name fitness-challenge-app`.

Keep API keys private. Never paste them into `index.html`, a public repository, or a chat. OpenAI API usage is billed separately from a ChatGPT subscription. Meal photos are sent to OpenAI only when the user taps Analyze meal photo.

## Install and share with family
1. Open the deployed HTTPS address in Safari on iPhone.
2. Tap Share -> Add to Home Screen. Enable “Open as Web App” if that option appears.
3. Share the same website address with family members; each person adds their own Home Screen copy.

Each person's logs, goals, food diary, and measurements are stored locally on their device. There is no shared family dashboard and users cannot see one another's progress. Export a backup before changing website addresses, phones, or clearing Safari website data. Import the backup on the new device to restore it.

## Important when moving from the old Netlify URL
Browser storage is scoped to the website origin. The new Cloudflare URL will not automatically see data stored under the old Netlify URL. Before switching, open the old app on each device, go to Settings > Your data > Export backup, then open the new Cloudflare app and import that backup. Do not delete the old Netlify site until you have verified the new site and imported backups.

## Apple Health / Fitness integration limitation
This PWA cannot directly read Apple Health or Apple Fitness data because iOS HealthKit access is restricted to native iOS apps with explicit Health permissions. Automatic steps, workout, active-calorie, and exercise-minute sync requires a native iPhone app/companion with HealthKit integration; it is not included in this web-app package. The app supports manual workout completion and exercise-minute tracking in the meantime.

## Nutrition estimates
Photo-based portion and nutrition values are estimates. Camera angle, hidden ingredients, cooking oils, sauces, and serving sizes can cause meaningful errors. Review and adjust values before saving. USDA foods vary by preparation and brand; verify package labels when possible.

## Data compatibility
The app continues to use its existing `fitnessChallenge16w_v2` local-storage key and imports older `fitnessChallenge16w_v1` data when applicable. The service-worker cache is versioned so the new files are fetched after deployment. Keep a JSON backup before changing the site origin.
