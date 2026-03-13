# Presentation Timer

A fullscreen-friendly countdown timer for talks and presentations.

It is optimized for readability from a distance and displays only minutes and seconds.

## Features

- Large `mm:ss` countdown display
- Set duration using minutes and seconds
- Start, stop, and reset controls
- Fullscreen toggle button
- Install button for supported browsers
- Visual "time up" state
- End-of-timer beep alarm (Web Audio API)
- Progressive Web App (PWA) support with offline app shell

## Project Structure

- `index.html` - App markup and controls
- `styles.css` - Layout and visual design
- `script.js` - Timer logic and alarm sound
- `manifest.webmanifest` - PWA app metadata
- `service-worker.js` - Offline caching and update lifecycle
- `icons/` - Installable app icons

## Usage

1. Set the duration with `minutes` and `seconds`.
2. Click `Set`.
3. Click `Start` to begin countdown.
4. Click `Stop` to pause.
5. Click `Reset` to return to the last set duration.
6. Click `Fullscreen` for presentation mode.
7. Click `Install` (when shown) to install the app.

When the timer reaches `00:00`, an alarm sound plays.

## Run Locally

This is a static web app with no build step.

Option 1 (quick):
- Open `index.html` directly in your browser.

Option 2 (recommended):
- Serve the folder with any static server.
- Example with Python:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Install As App (PWA)

Requirements:
- Secure context (`https://`) or `localhost`
- A Chromium-based browser is recommended for the install prompt experience

Install steps:
1. Open the app in a supported browser.
2. Wait for the `Install` button to appear.
3. Click `Install` and confirm the browser prompt.

After installation, the app launches in standalone mode (app window without browser UI).

## Notes

- Browsers may restrict autoplay audio. Interacting with the page (for example clicking `Start`) enables sound reliably.
- Seconds are normalized on set. Example: `2` minutes and `75` seconds becomes `03:15`.
- On unsupported browsers, the `Install` button may not appear.

## License

This project is licensed under the MIT License.

See: https://opensource.org/licenses/MIT
