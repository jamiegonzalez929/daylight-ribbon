# Development Notes

## Project structure

- `index.html` contains the static shell
- `src/app.js` renders the controls, chart, and details panel
- `src/solar.mjs` contains the core daylight calculations
- `src/locations.mjs` defines the preset cities
- `scripts/generate-data.mjs` creates `src/daylight-data.mjs`
- `tests/solar.test.mjs` covers the core calculations

## Regenerating data

Run:

```bash
npm run generate-data
```

That command overwrites `src/daylight-data.mjs` with a fresh snapshot based on the current generator logic.
