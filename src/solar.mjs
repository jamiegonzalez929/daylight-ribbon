const ZENITH_DEGREES = 90.833;
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;
const MINUTES_PER_DAY = 24 * 60;
const YEAR = 2025;

function toRadians(value) {
  return value * DEG_TO_RAD;
}

function toDegrees(value) {
  return value * RAD_TO_DEG;
}

function normalizeAngle(angle) {
  return ((angle % 360) + 360) % 360;
}

function normalizeMinutes(minutes) {
  return ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
}

export function isLeapYear(year) {
  return year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
}

export function getDayCount(year) {
  return isLeapYear(year) ? 366 : 365;
}

export function formatDateFromDayOfYear(dayOfYear, year = YEAR) {
  const date = new Date(Date.UTC(year, 0, dayOfYear));
  return date.toISOString().slice(0, 10);
}

export function formatClockTime(minutes, utcOffsetHours) {
  const adjusted = normalizeMinutes(minutes + utcOffsetHours * 60);
  const hours = Math.floor(adjusted / 60);
  const mins = Math.round(adjusted % 60);
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function dayOfYearToFractionalYear(dayOfYear) {
  return (2 * Math.PI / 365) * (dayOfYear - 1);
}

export function solarDeclinationDegrees(dayOfYear) {
  const gamma = dayOfYearToFractionalYear(dayOfYear);
  const declination =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  return toDegrees(declination);
}

export function equationOfTimeMinutes(dayOfYear) {
  const gamma = dayOfYearToFractionalYear(dayOfYear);
  return 229.18 * (
    0.000075 +
    0.001868 * Math.cos(gamma) -
    0.032077 * Math.sin(gamma) -
    0.014615 * Math.cos(2 * gamma) -
    0.040849 * Math.sin(2 * gamma)
  );
}

export function computeSunTimes(dayOfYear, latitude, longitude, utcOffsetHours) {
  const declination = toRadians(solarDeclinationDegrees(dayOfYear));
  const latRad = toRadians(latitude);
  const zenith = toRadians(ZENITH_DEGREES);
  const equationOfTime = equationOfTimeMinutes(dayOfYear);
  const cosHourAngle = (
    Math.cos(zenith) / (Math.cos(latRad) * Math.cos(declination)) -
    Math.tan(latRad) * Math.tan(declination)
  );

  if (cosHourAngle <= -1 || cosHourAngle >= 1) {
    return null;
  }

  const hourAngle = toDegrees(Math.acos(cosHourAngle));
  const solarNoonUtc = 720 - (4 * longitude) - equationOfTime;
  const sunriseUtc = solarNoonUtc - hourAngle * 4;
  const sunsetUtc = solarNoonUtc + hourAngle * 4;

  return {
    sunriseUtc,
    sunsetUtc,
    daylightMinutes: sunsetUtc - sunriseUtc,
    sunriseLocal: formatClockTime(sunriseUtc, utcOffsetHours),
    sunsetLocal: formatClockTime(sunsetUtc, utcOffsetHours),
    solarNoonLocal: formatClockTime(solarNoonUtc, utcOffsetHours)
  };
}

export function generateLocationYear(location, year = YEAR) {
  const days = [];
  const dayCount = getDayCount(year);

  for (let dayOfYear = 1; dayOfYear <= dayCount; dayOfYear += 1) {
    const times = computeSunTimes(
      dayOfYear,
      location.latitude,
      location.longitude,
      location.utcOffsetHours
    );

    if (!times) {
      continue;
    }

    days.push({
      dayOfYear,
      date: formatDateFromDayOfYear(dayOfYear - 1, year),
      sunrise: times.sunriseLocal,
      sunset: times.sunsetLocal,
      solarNoon: times.solarNoonLocal,
      daylightMinutes: Math.round(times.daylightMinutes)
    });
  }

  const peakDay = days.reduce((best, day) => (
    day.daylightMinutes > best.daylightMinutes ? day : best
  ));
  const shortestDay = days.reduce((best, day) => (
    day.daylightMinutes < best.daylightMinutes ? day : best
  ));

  return {
    ...location,
    year,
    days,
    summary: {
      longestDay: peakDay,
      shortestDay
    }
  };
}

export function summarizeYear(locations, year = YEAR) {
  return {
    generatedAt: new Date().toISOString(),
    year,
    locations: locations.map((location) => generateLocationYear(location, year))
  };
}
