"use strict";

const weatherUrlCels =
  "https://api.open-meteo.com/v1/forecast?latitude=48.3612&longitude=24.3929&current=temperature_2m,wind_speed_10m,rain,weather_code,cloud_cover&forecast_days=14&wind_speed_unit=ms";
const weatherUrlFar = weatherUrlCels + "&temperature_unit=fahrenheit";

let isCelsDegree = false;

const weatherEl = document.createElement('div');
weatherEl.style.cssText = 'margin: 30px auto; padding: 15px; width: 40%; height: 150px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; font-size: clamp(12px, 3vw, 32px); border: 1px solid;'

const tempUnitBtn = document.createElement("button");
tempUnitBtn.style.fontSize = 'clamp(12px, 2vw, 32px)';
tempUnitBtn.onclick = switchTemperatureUnit;

const temTitle = document.createElement("span");
temTitle.textContent = "Current temperature: ";
const currentTempreture = document.createElement("span");
const temperatureInfoEl = document.createElement("div");
temperatureInfoEl.append(temTitle, currentTempreture);

const windInfoEl = document.createElement("div");
windInfoEl.textContent = `Current speed of wind: `;

weatherEl.append(temperatureInfoEl, windInfoEl, tempUnitBtn);
document.body.append(weatherEl);

function updateWeather({
      current: { temperature_2m: temperature, wind_speed_10m:wind },
      current_units: { temperature_2m: tempUnits, wind_speed_10m: windUnits },
    }) {
  currentTempreture.textContent = `${temperature} ${tempUnits}`;
  currentTempreture.style.color = calcTemperatureColor(temperature);
  windInfoEl.textContent = `Current speed of wind: ${wind} ${windUnits}`;
}

function switchTemperatureUnit() {
  isCelsDegree = !isCelsDegree;
  tempUnitBtn.textContent = `Swich to ${isCelsDegree ? "°F" : "°C"}`;
  
  fetch(isCelsDegree ? weatherUrlCels : weatherUrlFar)
  .then((res) => res.json())
  .then(updateWeather)
  .catch(console.error);
}

function calcTemperatureColor(temp) {
  const temperature = isCelsDegree ? temp : (temp - 32) / 1.8
  if (!temperature) return "grey";
  if (temperature < 0) return "blue";
  if (temperature === 0) return "black";
  if (temperature > 0 && temperature <= 40) return "green";
  return "red";
}

switchTemperatureUnit()