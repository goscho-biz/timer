# Presentation Timer

A fullscreen-friendly countdown timer for talks and presentations.

It is optimized for readability from a distance and displays only minutes and seconds.

## Features

- Large `mm:ss` countdown display
- Set duration using minutes and seconds
- Start, stop, and reset controls
- Fullscreen toggle button
- Visual "time up" state
- End-of-timer beep alarm (Web Audio API)

## Project Structure

- `index.html` - App markup and controls
- `styles.css` - Layout and visual design
- `script.js` - Timer logic and alarm sound

## Usage

1. Set the duration with `minutes` and `seconds`.
2. Click `Set`.
3. Click `Start` to begin countdown.
4. Click `Stop` to pause.
5. Click `Reset` to return to the last set duration.
6. Click `Fullscreen` for presentation mode.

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

## Notes

- Browsers may restrict autoplay audio. Interacting with the page (for example clicking `Start`) enables sound reliably.
- Seconds are normalized on set. Example: `2` minutes and `75` seconds becomes `03:15`.

## License

This project is licensed under the MIT License.

See: https://opensource.org/licenses/MIT
