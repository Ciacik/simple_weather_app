const cardEl = document.querySelector('.card');
const weatherForm = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');
const suggestionsListEl = document.getElementById('suggestions-list');
const submitButton = weatherForm.querySelector('button[type="submit"]');
const locationBtn = document.getElementById('location-btn');
const unitOptionButtons = document.querySelectorAll('.unit-option');
const recentSection = document.getElementById('recent-section');
const recentListEl = document.getElementById('recent-list');
const clearRecentBtn = document.getElementById('clear-recent-btn');
const statusMessage = document.getElementById('status-message');
const weatherResultPrimary = document.getElementById('weather-result-primary');
const weatherResultSecondary = document.getElementById('weather-result-secondary');
const cityNameEl = document.getElementById('city-name');
const weatherIconEl = document.getElementById('weather-icon');
const temperatureEl = document.getElementById('temperature');
const weatherDescEl = document.getElementById('weather-desc');
const tempRangeEl = document.getElementById('temp-range');
const feelsLikeEl = document.getElementById('feels-like');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const hourlyListEl = document.getElementById('hourly-list');
const hourlyPrevBtn = document.getElementById('hourly-prev');
const hourlyNextBtn = document.getElementById('hourly-next');
const forecastListEl = document.getElementById('forecast-list');

const weatherCodes = {
  0: 'Cerah',
  1: 'Cerah berawan',
  2: 'Sebagian berawan',
  3: 'Mendung',
  45: 'Berkabut',
  48: 'Kabut tebal',
  51: 'Gerimis ringan',
  53: 'Gerimis sedang',
  55: 'Gerimis lebat',
  61: 'Hujan ringan',
  63: 'Hujan sedang',
  65: 'Hujan lebat',
  71: 'Salju ringan',
  73: 'Salju sedang',
  75: 'Salju lebat',
  80: 'Hujan lokal ringan',
  81: 'Hujan lokal sedang',
  82: 'Hujan lokal deras',
  95: 'Badai petir',
  96: 'Badai petir & hujan es',
  99: 'Badai petir hebat',
};

const SVG_ICONS = {
  sun: `<svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`,
  moon: `<svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`,
  cloudSun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2" stroke="#fbbf24"></path><path d="m4.93 4.93 1.41 1.41" stroke="#fbbf24"></path><path d="M20 12h2" stroke="#fbbf24"></path><path d="m19.07 4.93-1.41 1.41" stroke="#fbbf24"></path><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128" stroke="#fbbf24"></path><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"></path></svg>`,
  cloudMoon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.188 8.5A6 6 0 0 1 16 4a1 1 0 0 0 6 6 6 6 0 0 1-3 5.197" stroke="#fbbf24"></path><path d="M13 16a3 3 0 1 1 0 6H7a5 5 0 1 1 4.9-6Z"></path></svg>`,
  cloud: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>`,
  fog: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M16 17H7" opacity="0.7"></path><path d="M17 21H9" opacity="0.55"></path></svg>`,
  drizzle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M8 19v1" stroke="#60a5fa"></path><path d="M8 14v1" stroke="#60a5fa"></path><path d="M16 19v1" stroke="#60a5fa"></path><path d="M16 14v1" stroke="#60a5fa"></path><path d="M12 21v1" stroke="#60a5fa"></path><path d="M12 16v1" stroke="#60a5fa"></path></svg>`,
  rain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M16 14v6" stroke="#60a5fa"></path><path d="M8 14v6" stroke="#60a5fa"></path><path d="M12 16v6" stroke="#60a5fa"></path></svg>`,
  storm: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"></path><path d="m13 12-3 5h4l-3 5" stroke="#fbbf24"></path></svg>`,
  snow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M8 15h.01" stroke="#60a5fa" stroke-width="2.6"></path><path d="M8 19h.01" stroke="#60a5fa" stroke-width="2.6"></path><path d="M12 17h.01" stroke="#60a5fa" stroke-width="2.6"></path><path d="M12 21h.01" stroke="#60a5fa" stroke-width="2.6"></path><path d="M16 15h.01" stroke="#60a5fa" stroke-width="2.6"></path><path d="M16 19h.01" stroke="#60a5fa" stroke-width="2.6"></path></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`,
};

function getWeatherDescription(code) {
  return weatherCodes[code] || `Kode cuaca: ${code}`;
}

function getWeatherIconSvg(code, isDay = 1) {
  if (code === 0) return isDay === 0 ? SVG_ICONS.moon : SVG_ICONS.sun;
  if (code === 1 || code === 2) return isDay === 0 ? SVG_ICONS.cloudMoon : SVG_ICONS.cloudSun;
  if (code === 3) return SVG_ICONS.cloud;
  if (code === 45 || code === 48) return SVG_ICONS.fog;
  if ([51, 53, 55].includes(code)) return SVG_ICONS.drizzle;
  if ([61, 63, 65, 80, 81, 82].includes(code)) return SVG_ICONS.rain;
  if ([71, 73, 75].includes(code)) return SVG_ICONS.snow;
  if ([95, 96, 99].includes(code)) return SVG_ICONS.storm;
  return SVG_ICONS.cloud;
}

function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle('error', isError);
}

function setResultVisible(isVisible) {
  weatherResultPrimary.classList.toggle('hidden', !isVisible);
  weatherResultSecondary.classList.toggle('hidden', !isVisible);
  cardEl.classList.toggle('has-result', isVisible);
}

const LAST_CITY_KEY = 'lastCity';
const UNIT_KEY = 'temperatureUnit';
const RECENT_CITIES_KEY = 'recentCities';
const MAX_RECENT_CITIES = 6;

function loadRecentCities() {
  try {
    const raw = localStorage.getItem(RECENT_CITIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => typeof item === 'string' && item.trim().length >= 3);
  } catch {
    return [];
  }
}

let currentUnit = localStorage.getItem(UNIT_KEY) || 'C';
let lastTemperatureC = null;
let lastFeelsLikeC = null;
let lastForecastDays = [];
let lastHourlyItems = [];
let recentCities = loadRecentCities();
let debounceTimer = null;

function convertTempValue(tempC) {
  if (currentUnit === 'F') {
    return Math.round((tempC * 9) / 5 + 32);
  }
  return Math.round(tempC);
}

function formatTemperature(tempC) {
  return `${convertTempValue(tempC)}°${currentUnit}`;
}

function formatShortTemp(tempC) {
  return `${convertTempValue(tempC)}°`;
}

function renderTemperatures() {
  if (lastTemperatureC === null || lastFeelsLikeC === null) return;
  temperatureEl.textContent = formatShortTemp(lastTemperatureC);
  feelsLikeEl.textContent = formatTemperature(lastFeelsLikeC);

  if (lastForecastDays.length > 0) {
    const today = lastForecastDays[0];
    tempRangeEl.innerHTML = `<span>T: ${formatShortTemp(today.maxC)}</span><span>R: ${formatShortTemp(today.minC)}</span>`;
  }
}

function formatDayLabel(dateString, index) {
  if (index === 0) return 'Hari ini';
  const date = new Date(`${dateString}T00:00:00`);
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(date);
}

function renderForecast() {
  forecastListEl.innerHTML = '';

  lastForecastDays.forEach((day, index) => {
    const item = document.createElement('div');
    item.className = 'forecast-item';

    const dayEl = document.createElement('span');
    dayEl.className = 'forecast-day';
    dayEl.textContent = formatDayLabel(day.date, index);

    const conditionEl = document.createElement('div');
    conditionEl.className = 'forecast-condition';

    const iconEl = document.createElement('span');
    iconEl.className = 'forecast-icon';
    iconEl.innerHTML = getWeatherIconSvg(day.weatherCode, 1);

    const descEl = document.createElement('span');
    descEl.className = 'forecast-desc-text';
    descEl.textContent = getWeatherDescription(day.weatherCode);

    conditionEl.append(iconEl, descEl);

    const tempsEl = document.createElement('span');
    tempsEl.className = 'forecast-temps';
    tempsEl.innerHTML = `<span class="forecast-max">${formatShortTemp(day.maxC)}</span><span class="forecast-min">/ ${formatShortTemp(day.minC)}</span>`;

    item.append(dayEl, conditionEl, tempsEl);
    forecastListEl.appendChild(item);
  });
}

function renderHourlyForecast() {
  hourlyListEl.innerHTML = '';

  lastHourlyItems.forEach((hour, index) => {
    const item = document.createElement('div');
    item.className = index === 0 ? 'hourly-item is-now' : 'hourly-item';

    const timeEl = document.createElement('span');
    timeEl.className = 'hourly-time';
    timeEl.textContent = index === 0 ? 'Sekarang' : hour.time.slice(11, 16);

    const iconEl = document.createElement('span');
    iconEl.className = 'hourly-icon';
    iconEl.innerHTML = getWeatherIconSvg(hour.weatherCode, hour.isDay);
    iconEl.title = getWeatherDescription(hour.weatherCode);

    const tempEl = document.createElement('span');
    tempEl.className = 'hourly-temp';
    tempEl.textContent = formatShortTemp(hour.tempC);

    item.append(timeEl, iconEl, tempEl);
    hourlyListEl.appendChild(item);
  });

  hourlyListEl.scrollLeft = 0;
  updateHourlyNavButtons();
}

function updateUnitButtons() {
  unitOptionButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.unit === currentUnit);
  });
}

function removeRecentCity(cityToRemove) {
  recentCities = recentCities.filter(
    (item) => item.toLowerCase() !== cityToRemove.toLowerCase()
  );
  localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(recentCities));
  renderRecentCities();
}

function renderRecentCities() {
  if (recentCities.length === 0) {
    recentSection.classList.add('hidden');
    return;
  }

  recentSection.classList.remove('hidden');
  recentListEl.innerHTML = '';

  recentCities.forEach((city) => {
    const chip = document.createElement('div');
    chip.className = 'recent-chip';
    chip.setAttribute('role', 'button');
    chip.tabIndex = 0;

    const labelSpan = document.createElement('span');
    labelSpan.textContent = city;

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'recent-chip-remove';
    removeBtn.title = `Hapus ${city}`;
    removeBtn.setAttribute('aria-label', `Hapus ${city} dari riwayat`);
    removeBtn.innerHTML = SVG_ICONS.close;
    removeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      removeRecentCity(city);
    });

    chip.addEventListener('click', () => {
      cityInput.value = city;
      fetchWeatherByCity(city);
    });

    chip.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        cityInput.value = city;
        fetchWeatherByCity(city);
      }
    });

    chip.append(labelSpan, removeBtn);
    recentListEl.appendChild(chip);
  });
}

function saveRecentCity(cityName) {
  if (!cityName || cityName.trim().length < 3) return;
  const cleanName = cityName.trim();
  const filtered = recentCities.filter(
    (item) => item.toLowerCase() !== cleanName.toLowerCase()
  );
  recentCities = [cleanName, ...filtered].slice(0, MAX_RECENT_CITIES);
  localStorage.setItem(RECENT_CITIES_KEY, JSON.stringify(recentCities));
  renderRecentCities();
}

const weatherCanvas = document.getElementById('weather-canvas');
const weatherCtx = weatherCanvas.getContext('2d');
const lightningFlashEl = document.getElementById('lightning-flash');
const previewButtons = document.querySelectorAll('.preview-btn');
const activeEffectLabel = document.getElementById('active-effect-label');

const ALL_THEMES = [
  'theme-clear',
  'theme-cloudy',
  'theme-fog',
  'theme-rain',
  'theme-storm',
  'theme-snow',
  'theme-night',
];

let weatherAnimId = null;
let lightningTimer = null;
let activeBolt = null;
let particles = [];

function resizeCanvas() {
  weatherCanvas.width = window.innerWidth;
  weatherCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

function stopWeatherEffect() {
  if (weatherAnimId) {
    cancelAnimationFrame(weatherAnimId);
    weatherAnimId = null;
  }
  if (lightningTimer) {
    clearTimeout(lightningTimer);
    lightningTimer = null;
  }
  activeBolt = null;
  lightningFlashEl.classList.remove('active');
  weatherCtx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);
}

function createLightningBolt() {
  const startX = weatherCanvas.width * (0.2 + Math.random() * 0.6);
  const points = [{ x: startX, y: 0 }];
  let x = startX;
  let y = 0;
  const maxY = weatherCanvas.height * (0.55 + Math.random() * 0.25);

  while (y < maxY) {
    x += (Math.random() - 0.5) * 65;
    y += 22 + Math.random() * 28;
    points.push({ x, y });
  }

  activeBolt = { points, alpha: 1 };
  lightningFlashEl.classList.add('active');
  setTimeout(() => lightningFlashEl.classList.remove('active'), 110);
}

function scheduleNextLightning() {
  const delay = 2200 + Math.random() * 3800;
  lightningTimer = setTimeout(() => {
    createLightningBolt();
    scheduleNextLightning();
  }, delay);
}

function startWeatherEffect(theme) {
  stopWeatherEffect();
  const w = weatherCanvas.width;
  const h = weatherCanvas.height;

  if (theme === 'theme-rain' || theme === 'theme-storm') {
    const isStorm = theme === 'theme-storm';
    const count = isStorm ? 170 : 105;

    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      length: isStorm ? 16 + Math.random() * 14 : 12 + Math.random() * 10,
      speedY: isStorm ? 14 + Math.random() * 8 : 9 + Math.random() * 6,
      speedX: isStorm ? -3.2 : -1.6,
      opacity: 0.22 + Math.random() * 0.42,
    }));

    if (isStorm) {
      setTimeout(createLightningBolt, 500);
      scheduleNextLightning();
    }

    function drawRain() {
      weatherCtx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);
      weatherCtx.lineCap = 'round';

      particles.forEach((drop) => {
        weatherCtx.strokeStyle = `rgba(219, 234, 254, ${drop.opacity})`;
        weatherCtx.lineWidth = isStorm ? 1.5 : 1.1;
        weatherCtx.beginPath();
        weatherCtx.moveTo(drop.x, drop.y);
        weatherCtx.lineTo(drop.x + drop.speedX * 1.4, drop.y + drop.length);
        weatherCtx.stroke();

        drop.x += drop.speedX;
        drop.y += drop.speedY;

        if (drop.y > weatherCanvas.height) {
          drop.y = -drop.length;
          drop.x = Math.random() * (weatherCanvas.width + 120);
        }
      });

      if (activeBolt) {
        weatherCtx.save();
        weatherCtx.strokeStyle = `rgba(224, 242, 254, ${activeBolt.alpha})`;
        weatherCtx.shadowColor = '#bae6fd';
        weatherCtx.shadowBlur = 18;
        weatherCtx.lineWidth = 2.6;
        weatherCtx.beginPath();
        activeBolt.points.forEach((pt, idx) => {
          if (idx === 0) weatherCtx.moveTo(pt.x, pt.y);
          else weatherCtx.lineTo(pt.x, pt.y);
        });
        weatherCtx.stroke();
        weatherCtx.restore();

        activeBolt.alpha -= 0.08;
        if (activeBolt.alpha <= 0) activeBolt = null;
      }

      weatherAnimId = requestAnimationFrame(drawRain);
    }

    drawRain();
  } else if (theme === 'theme-snow') {
    particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: 1.5 + Math.random() * 3.2,
      speedY: 0.8 + Math.random() * 1.6,
      angle: Math.random() * Math.PI * 2,
      sway: 0.4 + Math.random() * 0.9,
      opacity: 0.45 + Math.random() * 0.5,
    }));

    function drawSnow() {
      weatherCtx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);

      particles.forEach((flake) => {
        weatherCtx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
        weatherCtx.beginPath();
        weatherCtx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        weatherCtx.fill();

        flake.angle += 0.015;
        flake.x += Math.sin(flake.angle) * flake.sway;
        flake.y += flake.speedY;

        if (flake.y > weatherCanvas.height + 6) {
          flake.y = -6;
          flake.x = Math.random() * weatherCanvas.width;
        }
      });

      weatherAnimId = requestAnimationFrame(drawSnow);
    }

    drawSnow();
  } else if (theme === 'theme-night') {
    particles = Array.from({ length: 90 }, () => ({
      x: Math.random() * w,
      y: Math.random() * (h * 0.72),
      radius: 0.7 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025,
    }));

    function drawStars() {
      weatherCtx.clearRect(0, 0, weatherCanvas.width, weatherCanvas.height);

      particles.forEach((star) => {
        star.phase += star.speed;
        const alpha = 0.25 + ((Math.sin(star.phase) + 1) / 2) * 0.75;
        weatherCtx.fillStyle = `rgba(248, 250, 252, ${alpha})`;
        weatherCtx.beginPath();
        weatherCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        weatherCtx.fill();
      });

      weatherAnimId = requestAnimationFrame(drawStars);
    }

    drawStars();
  }
}

function applyTheme(theme) {
  document.body.classList.remove(...ALL_THEMES);
  document.body.classList.add(theme);

  previewButtons.forEach((btn) => {
    const isActive = btn.dataset.theme === theme;
    btn.classList.toggle('active', isActive);
    if (isActive && activeEffectLabel) {
      activeEffectLabel.textContent = btn.dataset.label || '';
    }
  });

  startWeatherEffect(theme);
}

function updateBackgroundTheme(weatherCode, isDay) {
  let theme = 'theme-cloudy';

  if ([95, 96, 99].includes(weatherCode)) {
    theme = 'theme-storm';
  } else if ([71, 73, 75].includes(weatherCode)) {
    theme = 'theme-snow';
  } else if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(weatherCode)) {
    theme = 'theme-rain';
  } else if ([45, 48].includes(weatherCode)) {
    theme = 'theme-fog';
  } else if (isDay === 0) {
    theme = 'theme-night';
  } else if (weatherCode === 0 || weatherCode === 1) {
    theme = 'theme-clear';
  }

  applyTheme(theme);
}

previewButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    applyTheme(btn.dataset.theme);
  });
});

function updateHourlyNavButtons() {
  const maxScroll = hourlyListEl.scrollWidth - hourlyListEl.clientWidth;
  hourlyPrevBtn.disabled = hourlyListEl.scrollLeft <= 2;
  hourlyNextBtn.disabled = hourlyListEl.scrollLeft >= maxScroll - 2;
}

hourlyPrevBtn.addEventListener('click', () => {
  hourlyListEl.scrollBy({ left: -220, behavior: 'smooth' });
});

hourlyNextBtn.addEventListener('click', () => {
  hourlyListEl.scrollBy({ left: 220, behavior: 'smooth' });
});

hourlyListEl.addEventListener('scroll', updateHourlyNavButtons);

hourlyListEl.addEventListener(
  'wheel',
  (event) => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      hourlyListEl.scrollLeft += event.deltaY;
    }
  },
  { passive: false }
);

let isDraggingHourly = false;
let dragStartX = 0;
let dragStartScrollLeft = 0;

hourlyListEl.addEventListener('mousedown', (event) => {
  isDraggingHourly = true;
  hourlyListEl.classList.add('is-dragging');
  dragStartX = event.pageX - hourlyListEl.offsetLeft;
  dragStartScrollLeft = hourlyListEl.scrollLeft;
});

hourlyListEl.addEventListener('mousemove', (event) => {
  if (!isDraggingHourly) return;
  event.preventDefault();
  const x = event.pageX - hourlyListEl.offsetLeft;
  const walk = (x - dragStartX) * 1.4;
  hourlyListEl.scrollLeft = dragStartScrollLeft - walk;
});

function stopHourlyDrag() {
  isDraggingHourly = false;
  hourlyListEl.classList.remove('is-dragging');
}

hourlyListEl.addEventListener('mouseup', stopHourlyDrag);
hourlyListEl.addEventListener('mouseleave', stopHourlyDrag);

updateUnitButtons();
renderRecentCities();
applyTheme('theme-clear');

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  locationBtn.disabled = isLoading;
}

async function fetchWeatherByCoords(latitude, longitude, locationLabel) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`;
  const weatherResponse = await fetch(weatherUrl);
  if (!weatherResponse.ok) {
    throw new Error('Gagal mengambil data cuaca.');
  }
  const weatherData = await weatherResponse.json();

  const current = weatherData.current;
  const hourly = weatherData.hourly;
  const daily = weatherData.daily;

  lastTemperatureC = current.temperature_2m;
  lastFeelsLikeC = current.apparent_temperature;

  const currentHourPrefix = current.time.slice(0, 13);
  const startHourIndex = hourly.time.findIndex((t) => t >= currentHourPrefix);
  const safeStartIndex = startHourIndex === -1 ? 0 : startHourIndex;

  lastHourlyItems = hourly.time
    .slice(safeStartIndex, safeStartIndex + 24)
    .map((time, offset) => ({
      time,
      tempC: offset === 0 ? current.temperature_2m : hourly.temperature_2m[safeStartIndex + offset],
      weatherCode: offset === 0 ? current.weather_code : hourly.weather_code[safeStartIndex + offset],
      isDay: offset === 0 ? current.is_day : hourly.is_day[safeStartIndex + offset],
    }));

  lastForecastDays = daily.time.map((date, index) => ({
    date,
    weatherCode: daily.weather_code[index],
    maxC: daily.temperature_2m_max[index],
    minC: daily.temperature_2m_min[index],
  }));

  cityNameEl.textContent = locationLabel;
  weatherIconEl.innerHTML = getWeatherIconSvg(current.weather_code, current.is_day);
  weatherDescEl.textContent = getWeatherDescription(current.weather_code);
  renderTemperatures();
  humidityEl.textContent = `${current.relative_humidity_2m}%`;
  windSpeedEl.innerHTML = `${current.wind_speed_10m} <span class="wind-unit">km/jam</span>`;
  updateBackgroundTheme(current.weather_code, current.is_day);
  renderHourlyForecast();
  renderForecast();

  setStatus('');
  setResultVisible(true);
}

async function fetchWeatherByCity(city) {
  setStatus(`Mencari cuaca untuk "${city}"...`);
  setResultVisible(false);
  setLoading(true);

  try {
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=id`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
      throw new Error('Gagal menghubungi layanan pencarian kota.');
    }
    const geoData = await geoResponse.json();

    if (!geoData.results || geoData.results.length === 0) {
      setStatus(`Kota "${city}" tidak ditemukan.`, true);
      return;
    }

    const { name, country, latitude, longitude } = geoData.results[0];

    await fetchWeatherByCoords(latitude, longitude, country ? `${name}, ${country}` : name);

    localStorage.setItem(LAST_CITY_KEY, name);
    saveRecentCity(name);
  } catch (error) {
    setStatus('Terjadi kesalahan saat mengambil data cuaca.', true);
    console.error(error);
  } finally {
    setLoading(false);
  }
}

function fetchWeatherByLocation() {
  if (!navigator.geolocation) {
    setStatus('Browser kamu tidak mendukung fitur lokasi otomatis.', true);
    return;
  }

  setStatus('Mendeteksi lokasimu...');
  setResultVisible(false);
  setLoading(true);

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        setStatus('Mengambil data cuaca di lokasimu...');
        await fetchWeatherByCoords(latitude, longitude, 'Lokasi Anda');
      } catch (error) {
        setStatus('Terjadi kesalahan saat mengambil data cuaca.', true);
        console.error(error);
      } finally {
        setLoading(false);
      }
    },
    (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        setStatus('Izin lokasi ditolak. Izinkan akses lokasi di browser untuk memakai fitur ini.', true);
      } else {
        setStatus('Gagal mendeteksi lokasi. Coba cari nama kota secara manual.', true);
      }
      setLoading(false);
    }
  );
}

function hideSuggestions() {
  suggestionsListEl.innerHTML = '';
  suggestionsListEl.classList.add('hidden');
}

async function selectSuggestion(place) {
  hideSuggestions();
  cityInput.value = place.name;
  setStatus(`Mengambil cuaca untuk "${place.name}"...`);
  setResultVisible(false);
  setLoading(true);

  try {
    const label = place.country ? `${place.name}, ${place.country}` : place.name;
    await fetchWeatherByCoords(place.latitude, place.longitude, label);
    localStorage.setItem(LAST_CITY_KEY, place.name);
    saveRecentCity(place.name);
  } catch (error) {
    setStatus('Terjadi kesalahan saat mengambil data cuaca.', true);
    console.error(error);
  } finally {
    setLoading(false);
  }
}

async function fetchCitySuggestions(query) {
  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=id`;
    const response = await fetch(url);
    if (!response.ok) return;
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      hideSuggestions();
      return;
    }

    suggestionsListEl.innerHTML = '';
    data.results.forEach((place) => {
      const li = document.createElement('li');
      li.className = 'suggestion-item';

      const nameSpan = document.createElement('span');
      nameSpan.className = 'suggestion-name';
      nameSpan.textContent = place.name;

      const subSpan = document.createElement('span');
      subSpan.className = 'suggestion-sub';
      subSpan.textContent = [place.admin1, place.country].filter(Boolean).join(', ');

      li.append(nameSpan, subSpan);
      li.addEventListener('click', () => selectSuggestion(place));
      suggestionsListEl.appendChild(li);
    });

    suggestionsListEl.classList.remove('hidden');
  } catch {
    hideSuggestions();
  }
}

weatherForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(debounceTimer);
  hideSuggestions();

  const city = cityInput.value.trim();

  if (!city) {
    setStatus('Masukkan nama kota terlebih dahulu.', true);
    return;
  }

  fetchWeatherByCity(city);
});

cityInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);
  const query = cityInput.value.trim();

  if (query.length < 2) {
    hideSuggestions();
    return;
  }

  debounceTimer = setTimeout(() => {
    fetchCitySuggestions(query);
  }, 300);
});

document.addEventListener('click', (event) => {
  if (!event.target.closest('.search-box')) {
    hideSuggestions();
  }
});

cityInput.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    hideSuggestions();
  }
});

locationBtn.addEventListener('click', fetchWeatherByLocation);

clearRecentBtn.addEventListener('click', () => {
  recentCities = [];
  localStorage.removeItem(RECENT_CITIES_KEY);
  renderRecentCities();
});

unitOptionButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedUnit = btn.dataset.unit;
    if (selectedUnit === currentUnit) return;
    currentUnit = selectedUnit;
    localStorage.setItem(UNIT_KEY, currentUnit);
    updateUnitButtons();
    renderTemperatures();
    renderHourlyForecast();
    renderForecast();
  });
});

const savedCity = localStorage.getItem(LAST_CITY_KEY);
if (savedCity) {
  cityInput.value = savedCity;
  fetchWeatherByCity(savedCity);
}
