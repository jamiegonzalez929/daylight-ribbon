import test from "node:test";
import assert from "node:assert/strict";
import {
  computeSunTimes,
  generateLocationYear,
  solarDeclinationDegrees
} from "../src/solar.mjs";

test("solar declination is near zero around the March equinox", () => {
  const declination = solarDeclinationDegrees(79);
  assert.ok(Math.abs(declination) < 1);
});

test("Brooklyn has much longer daylight near the summer solstice than winter solstice", () => {
  const summer = computeSunTimes(172, 40.6782, -73.9442, -5);
  const winter = computeSunTimes(355, 40.6782, -73.9442, -5);

  assert.ok(summer);
  assert.ok(winter);
  assert.ok(summer.daylightMinutes > 890);
  assert.ok(winter.daylightMinutes < 580);
});

test("year generation includes every day for a non-leap year", () => {
  const locationYear = generateLocationYear({
    id: "test-city",
    name: "Test City",
    latitude: 41.8781,
    longitude: -87.6298,
    utcOffsetHours: -6
  }, 2025);

  assert.equal(locationYear.days.length, 365);
  assert.match(locationYear.summary.longestDay.date, /^2025-06-(19|20|21|22)$/);
  assert.ok(locationYear.summary.longestDay.daylightMinutes > locationYear.summary.shortestDay.daylightMinutes);
});
