'use strict'

class WeatherWidget {
constructor({ latitude = 48.3612, longitude = 24.3929 } = {}) {
  const params = new URLSearchParams({
    latitude, longitude,
    current: 'temperature_2m,wind_speed_10m,rain,weather_code,cloud_cover',
    forecast_days: 14, wind_speed_unit: 'ms',
  });

  this.baseUrl = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;

  this.isCelsDegree = false;

  this.render();
  this.initEvents();
  this.switchTemperatureUnit();
}

  render() {
    this.element = document.createElement('div');
    this.element.style.cssText =
      'margin: 30px auto; padding: 15px; width: 40%; height: 150px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; font-size: clamp(12px, 3vw, 32px); border: 1px solid;';

    const tempTitle = document.createElement('span');
    tempTitle.textContent = 'Current temperature: ';

    this.currentTemperatureEl = document.createElement('span');

    const temperatureInfoEl = document.createElement('div');
    temperatureInfoEl.append(tempTitle, this.currentTemperatureEl);

    this.windInfoEl = document.createElement('div');
    this.windInfoEl.textContent = 'Current speed of wind: ';

    this.tempUnitBtn = document.createElement('button');
    this.tempUnitBtn.type = 'button';
    this.tempUnitBtn.style.fontSize = 'clamp(12px, 2vw, 32px)';

    this.element.append(temperatureInfoEl, this.windInfoEl, this.tempUnitBtn);
  }

  initEvents() {
    this.tempUnitBtn.addEventListener('click', () => this.switchTemperatureUnit());
  }

  switchTemperatureUnit() {
    this.isCelsDegree = !this.isCelsDegree;
    this.tempUnitBtn.textContent = `Switch to ${this.isCelsDegree ? '°F' : '°C'}`;

    const url = this.isCelsDegree ? this.baseUrl : `${this.baseUrl}&temperature_unit=fahrenheit`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
        return res.json();
      })
      .then((data) => this.updateWeather(data))
      .catch((err) => console.error('Weather fetch error:', err.message));
  }

  updateWeather({
    current: { temperature_2m: temperature, wind_speed_10m: wind },
    current_units: { temperature_2m: tempUnits, wind_speed_10m: windUnits },
  }) {
    this.currentTemperatureEl.textContent = `${temperature} ${tempUnits}`;
    this.currentTemperatureEl.style.color = this.calcTemperatureColor(temperature);
    this.windInfoEl.textContent = `Current speed of wind: ${wind} ${windUnits}`;
  }

  calcTemperatureColor(temp) {
    if (temp == null) return 'grey';

    const tempInC = this.isCelsDegree ? temp : (temp - 32) / 1.8;

    if (tempInC < 0) return 'blue';
    if (tempInC === 0) return 'black';
    if (tempInC > 0 && tempInC <= 40) return 'green';
    return 'red';
  }

  mount(container = document.body) {
    container.append(this.element);
  }
}

const weather = new WeatherWidget({ latitude: 48.3612, longitude: 24.3929 });
weather.mount();