"use strict";

const searchForm = document.querySelector("#weather-search");
const cityInput = document.querySelector("#city-input");
const statusMessage = document.querySelector("#weather-status");
const weatherContent = document.querySelector("#weather-content");
const hourlyList = document.querySelector("#hourly-list");
const searchButton = searchForm.querySelector("button");

const weatherDescriptions = new Map([
  [0, "Clear sky"],
  [1, "Mostly clear"],
  [2, "Partly cloudy"],
  [3, "Overcast"],
  [45, "Fog"],
  [48, "Freezing fog"],
  [51, "Light drizzle"],
  [53, "Drizzle"],
  [55, "Heavy drizzle"],
  [61, "Light rain"],
  [63, "Rain"],
  [65, "Heavy rain"],
  [71, "Light snow"],
  [73, "Snow"],
  [75, "Heavy snow"],
  [80, "Rain showers"],
  [81, "Showers"],
  [82, "Heavy showers"],
  [95, "Thunderstorm"],
  [96, "Thunderstorm with hail"],
  [99, "Heavy thunderstorm with hail"],
]);

function setStatus(message, kind = "") {
  statusMessage.textContent = message;
  statusMessage.dataset.kind = kind;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather service returned ${response.status}. Please try again.`);
  }
  return response.json();
}

function setText(id, value) {
  document.querySelector(`#${id}`).textContent = value;
}

function renderHourly(hourly, currentTime) {
  hourlyList.replaceChildren();
  const startIndex = Math.max(0, hourly.time.findIndex((time) => time >= currentTime));

  for (let index = startIndex; index < Math.min(startIndex + 8, hourly.time.length); index += 1) {
    const item = document.createElement("div");
    item.className = "hourly-item";
    const time = document.createElement("span");
    time.className = "hourly-item__time";
    time.textContent = new Intl.DateTimeFormat(undefined, { hour: "numeric" }).format(new Date(hourly.time[index]));
    const temp = document.createElement("span");
    temp.className = "hourly-item__temp";
    temp.textContent = `${Math.round(hourly.temperature_2m[index])}°`;
    const condition = document.createElement("span");
    condition.className = "hourly-item__precip";
    condition.textContent = `${hourly.precipitation_probability[index] ?? 0}% rain`;
    item.append(time, temp, condition);
    hourlyList.append(item);
  }
}

async function loadCity(city) {
  const trimmedCity = city.trim();
  if (!trimmedCity) {
    setStatus("Enter a city name to search.", "error");
    return;
  }

  searchButton.disabled = true;
  setStatus(`Looking up ${trimmedCity}…`);
  try {
    const geoUrl = new URL("https://geocoding-api.open-meteo.com/v1/search");
    geoUrl.search = new URLSearchParams({ name: trimmedCity, count: "1", language: "en", format: "json" });
    const locations = await fetchJson(geoUrl);
    const location = locations.results?.[0];
    if (!location) {
      throw new Error(`No city found for “${trimmedCity}”. Check the spelling and try again.`);
    }

    const forecastUrl = new URL("https://api.open-meteo.com/v1/forecast");
    forecastUrl.search = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current: "temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m",
      hourly: "temperature_2m,precipitation_probability",
      timezone: "auto",
      forecast_days: "1",
    });
    const forecast = await fetchJson(forecastUrl);
    const current = forecast.current;

    setText("weather-place", [location.name, location.admin1, location.country].filter(Boolean).join(", "));
    setText("temperature", String(Math.round(current.temperature_2m)));
    setText("condition", weatherDescriptions.get(current.weather_code) || "Current conditions");
    setText("feels-like", `${Math.round(current.apparent_temperature)}°`);
    setText("humidity", `${current.relative_humidity_2m}%`);
    setText("wind", `${Math.round(current.wind_speed_10m)} km/h`);
    setText("precipitation", `${current.precipitation} mm`);
    setText("updated-at", `Updated ${new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date(current.time))}`);
    renderHourly(forecast.hourly, current.time);
    weatherContent.hidden = false;
    setStatus("");
  } catch (error) {
    setStatus(error instanceof Error ? error.message : "Could not load the forecast. Please try again.", "error");
  } finally {
    searchButton.disabled = false;
  }
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  void loadCity(cityInput.value);
});

void loadCity(cityInput.value);
