import { APP_DATA } from "./daylight-data.mjs";

const select = document.querySelector("#location-select");
const chartTitle = document.querySelector("#chart-title");
const stats = document.querySelector("#stats");
const chart = document.querySelector("#chart");
const details = document.querySelector("#details");

function toHoursAndMinutes(totalMinutes) {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${hours}h ${String(minutes).padStart(2, "0")}m`;
}

function renderStats(location) {
  stats.innerHTML = "";
  const earliestSunrise = location.days.reduce((best, day) => (
    day.sunrise < best.sunrise ? day : best
  ));
  const latestSunrise = location.days.reduce((best, day) => (
    day.sunrise > best.sunrise ? day : best
  ));
  const statRows = [
    ["Longest day", `${location.summary.longestDay.date} • ${toHoursAndMinutes(location.summary.longestDay.daylightMinutes)}`],
    ["Shortest day", `${location.summary.shortestDay.date} • ${toHoursAndMinutes(location.summary.shortestDay.daylightMinutes)}`],
    ["Sunrise range", `${earliestSunrise.sunrise} to ${latestSunrise.sunrise}`]
  ];

  for (const [label, value] of statRows) {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.innerHTML = `<h3>${label}</h3><p>${value}</p>`;
    stats.append(card);
  }
}

function renderChart(location) {
  chart.innerHTML = "";

  const maxDaylight = Math.max(...location.days.map((day) => day.daylightMinutes));
  const fragment = document.createDocumentFragment();

  for (const day of location.days) {
    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = "day-bar";
    bar.style.height = `${(day.daylightMinutes / maxDaylight) * 100}%`;
    bar.setAttribute("aria-label", `${day.date}: ${toHoursAndMinutes(day.daylightMinutes)}`);
    bar.dataset.day = JSON.stringify(day);
    fragment.append(bar);
  }

  chart.append(fragment);
}

function renderDetails(day) {
  details.innerHTML = `
    <h3>${day.date}</h3>
    <dl>
      <div><dt>Daylight</dt><dd>${toHoursAndMinutes(day.daylightMinutes)}</dd></div>
      <div><dt>Sunrise</dt><dd>${day.sunrise}</dd></div>
      <div><dt>Solar noon</dt><dd>${day.solarNoon}</dd></div>
      <div><dt>Sunset</dt><dd>${day.sunset}</dd></div>
    </dl>
  `;
}

function renderLocation(locationId) {
  const location = APP_DATA.locations.find((entry) => entry.id === locationId) ?? APP_DATA.locations[0];
  chartTitle.textContent = `${location.name} daylight across ${APP_DATA.year}`;
  renderStats(location);
  renderChart(location);
  renderDetails(location.summary.longestDay);
}

for (const location of APP_DATA.locations) {
  const option = document.createElement("option");
  option.value = location.id;
  option.textContent = location.name;
  select.append(option);
}

select.addEventListener("change", () => {
  renderLocation(select.value);
});

chart.addEventListener("click", (event) => {
  const bar = event.target.closest(".day-bar");
  if (!bar) {
    return;
  }

  renderDetails(JSON.parse(bar.dataset.day));
});

renderLocation(APP_DATA.locations[0].id);
