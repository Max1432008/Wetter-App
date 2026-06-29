const img_weather = document.getElementById("img-weather");
const realFeel = document.getElementById("real-feel");
const windDirection = document.getElementById("wind-direction");
const windSpeed = document.getElementById("wind-speed");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const pressure = document.getElementById("pressure");
const humidity = document.getElementById("humidity");

// Toggle Theme Benennung
const html = document.documentElement;
const img_moon_stars = document.getElementById("img_moon_stars");
const img_sun = document.getElementById("img_sun");
const div_toggle = document.getElementById("div_toggle");

function dark_mode() {
  const html = document.documentElement;
  html.setAttribute("data-theme", "dark");

  //* Settings for toggle theme
  img_moon_stars.style.filter = "grayscale(100%) brightness(0";
  img_sun.style.filter = "none";
  div_toggle.classList.remove("toggle-light");
}

function light_mode() {
  html.setAttribute("data-theme", "light");

  //* Settings for toggle theme
  img_moon_stars.style.filter = "grayscale(100%) brightness(0)";
  img_sun.style.filter = "grayscale(0%) brightness(0)";
  div_toggle.classList.toggle("toggle-light");
}

function toggleTheme() {
  const html = document.documentElement;
  console.log("Hallo");
  if (html.getAttribute("data-theme") === "light") {
    dark_mode();
  } else {
    light_mode();
  }
}

async function ladeWetter(stadt) {
  const response = await fetch(`http://127.0.0.1:8000/weather/${stadt}`);
  const data = await response.json();

  document.getElementById("stadt").textContent = data.stadt;
  document.getElementById("temperatur").textContent = `${data.temperatur}°C`;
  document.getElementById("beschreibung").textContent = data.beschreibung;

  return data;
}
ladeWetter("Tönning");

function getWochentag(datumStr) {
  const tage = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"];
  const datum = new Date(datumStr);
  return tage[datum.getDay()];
}

async function ladeWoche(stadt) {
  const response = await fetch(`http://127.0.0.1:8000/forecast/${stadt}/week`);
  const data = await response.json();
  return data;
}

async function zeigeWoche(stadt) {
  const tage = await ladeWoche(stadt);

  const template = document.getElementById("weather-card-template");
  const container = document.getElementById("forecast-container");

  container.innerHTML = "";

  tage.forEach((tag) => {
    const clone = template.content.cloneNode(true);

    const card = clone.querySelector(".weather-card2");

    card.addEventListener("mouseenter", () => {
      const details = card.querySelector(".details");
      if (details) {
        details.style.display = "block";
        card.classList.toggle("see-details");
        details.classList.toggle("weather-grid");
      }
    });

    card.addEventListener("mouseleave", () => {
      const details = card.querySelector(".details");
      if (details) {
        details.style.display = "none";
        card.classList.remove("see-details");
      }
    });

    clone.querySelector(".Day").textContent = getWochentag(tag.datum);
    clone.querySelector(".Temperatur").textContent = `${Math.round(tag.temp)}°`;
    clone.querySelector(".img-weather-card").src = tag.icon_url;

    clone.querySelector(".real-feel").textContent =
      `${Math.round(tag.realFeel)}°`;
    clone.querySelector(".wind").textContent = tag.wind;
    clone.querySelector(".pressure").textContent = `${tag.pressure} hPa`;
    clone.querySelector(".humidity").textContent = `${tag.humidity}%`;
    container.appendChild(clone);
  });
}

zeigeWoche("Moskau");
