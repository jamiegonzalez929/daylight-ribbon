# Daylight Ribbon

Daylight Ribbon is a small static data visualization that compares daylight duration across a full year for a handful of US cities that matter to me. It computes sunrise, solar noon, sunset, and daylight minutes locally using bundled solar formulas, then renders the year as a ribbon chart in the browser.

## Why it exists

I wanted a lightweight way to compare how the rhythm of light changes between cities I care about without depending on weather APIs, map services, or a backend. The result is a local-first visualization that is easy to inspect, test, and publish to GitHub Pages.

## Features

- Year-long daylight ribbon chart for five US cities
- Day-by-day sunrise, solar noon, and sunset detail on click
- Generated local dataset checked into the repo
- No third-party APIs and no build step required to view the app
- Automated tests for the daylight calculation module

## Setup

This project uses only Node.js 20+ and static files.

```bash
npm install
npm run generate-data
```

## How to run

Regenerate the bundled data if needed:

```bash
npm run generate-data
```

Serve the repo root with any static file server. For example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## How to test

```bash
npm test
```

## Example usage

1. Start a local static file server from the repo root.
2. Open the site in a browser.
3. Switch between Brooklyn, Chicago, Denver, Seattle, and Anchorage.
4. Click a day bar to inspect the sunrise, solar noon, and sunset times for that date.

## Limitations

- Fixed UTC offsets are used for each city, so daylight saving time is not modeled.
- The app focuses on a curated set of preset cities instead of arbitrary search or geocoding.
- The visualization uses a compact yearly view, so exact day labels are shown on interaction rather than on the axis.

## Next ideas

- Add an alternate chart mode for sunrise and sunset curves
- Support a richer city library or user-supplied coordinates
- Model daylight saving time as an optional display layer

## Documentation

- [Methodology](./docs/methodology.md)
- [Development Notes](./docs/development.md)
