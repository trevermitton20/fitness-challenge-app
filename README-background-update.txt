BACKGROUND IMAGE UPDATE

This build uses the supplied Camp Hope / giant sandwich image as the app's full-screen background. The image is included as challenge-background.jpg. App cards remain translucent for readability, and the header/navigation use translucent dark/light surfaces.

To update the existing Netlify site:
1. Extract this ZIP.
2. Deploy the contents of the 16-week-fitness-challenge folder to the existing Netlify site (preserve the netlify/functions/food-api.mjs function and netlify.toml).
3. Keep the existing Netlify environment variables (including OPENAI_API_KEY and USDA_API_KEY, if configured).
4. Reopen the installed Home Screen app. The service-worker cache was incremented to v4 so the new background is fetched.

The image is used as supplied. The app's data remains stored locally on each device.
