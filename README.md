# New Year tracker

A phone-friendly page that shows which countries enter the new year next, with a live countdown, the full list of midnights in your own time zone and a countdown to your own midnight. It works every year.

**Open the app:** https://srvisser.github.io/new-year-tracker/ (once GitHub Pages is on)

On an iPhone, open the link in Safari, tap Share and choose Add to Home Screen.

## Files

- `docs/` is the whole website, with no build step. GitHub Pages serves it from the `main` branch, folder `/docs`.
- `PLACES` in `docs/app.js` lists the places. Midnights are worked out from the time zone names, so summer time is handled.
- After changing `docs/app.js`, raise its `?v=` number in `index.html` and `sw.js`, and the cache name in `sw.js`.
- Add `?at=2026-12-31T22:59:50Z` to the address to see the page at another moment.
- `tools/icon.py` draws the icons (needs Pillow).
