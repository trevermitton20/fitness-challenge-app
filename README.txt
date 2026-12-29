# 16 Week Fitness Challenge

A mobile-first, installable Progressive Web App (PWA).

## Challenge rules built in
- 112 days (16 weeks)
- Daily calorie target, editable in Settings
- At least 30 minutes of exercise on regular days
- Up to 21 cheat days; each cheat day waives BOTH calorie and exercise requirements
- Starting and ending waist measurements
- Calendar, weekly consistency, calorie averages, and summary metrics
- Local device storage plus JSON export/import backup
- Offline caching after the first successful load

## Publish it so it can be installed on iPhone
A PWA must be served from an HTTPS website to install reliably. These files are ready to publish.

### Easiest option: Netlify Drop
1. Extract this ZIP.
2. Open https://app.netlify.com/drop in a browser and sign in or create a free account.
3. Drag the extracted `16-week-fitness-challenge` folder onto the page.
4. Netlify will provide an HTTPS web address.
5. Open that address in Safari on your iPhone.
6. Tap Share -> Add to Home Screen. Enable "Open as Web App" if that option appears.

You can also publish the folder with GitHub Pages or another static HTTPS host.

## Data and privacy
Challenge entries are stored locally in the browser on the device. They are not sent to a server. Use Settings -> Export backup to save a JSON backup. Import that backup on another device to restore it. Clearing Safari website data can erase the local challenge data, so export backups periodically.

## Notes
- A regular day is successful when calories are at or below the target AND exercise is at least 30 minutes.
- A cheat day is successful by definition and consumes one of the 21 allowances.
- You can edit or clear any day from the Check-in tab.
- The app does not sync automatically between devices.
