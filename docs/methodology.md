# Methodology

## Data source

The dataset is generated locally from deterministic solar calculations. There is no remote API call and no downloaded runtime data dependency.

## Calculation approach

`src/solar.mjs` uses standard approximations for:

- solar declination
- equation of time
- solar noon
- sunrise and sunset hour angle

The implementation uses the common 90.833 degree zenith approximation for sunrise and sunset, which accounts for refraction and the apparent solar radius.

## Known tradeoffs

- The calculations are appropriate for a lightweight visualization, not for navigation or legal definitions of sunrise and sunset.
- Each city uses a fixed UTC offset for the full year.
- The generated dataset targets 2025 and is checked into the repository for transparent inspection.
