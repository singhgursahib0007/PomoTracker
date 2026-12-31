# Pomo tracker

A Pomodoro timer you can install as an app. It is one HTML page with no build step.

**Open it:** https://singhgursahib0007.github.io/PomoTracker/

- Plans made of focus and break steps. Use a preset, set the lengths and rounds, or edit every step
- A minimal screen while a session runs
- A dial you drag to set the minutes
- Your own colours for focus and breaks, plus glow, clock weight and clock size
- Tasks, daily goal, streak, weekly chart and session log
- Soft chimes and calm background sounds, all generated in the browser
- Notifications and keep-screen-on
- Works offline. Data stays in your browser, with backup and restore in Settings

The only outside request is for the Google Sans Flex font, from Google Fonts.

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Files

- `index.html`: the whole app
- `sw.js`: offline support
- `manifest.webmanifest` and `icons/`: what makes it installable
