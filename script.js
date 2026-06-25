const img_weather = document.getElementById("img-weather");
const realFeel = document.getElementById("real-feel");
const windDirection = document.getElementById("wind-direction");
const windSpeed = document.getElementById("wind-speed");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const pressure = document.getElementById("pressure");
const humidity = document.getElementById("humidity");

function toggleTheme() {
  const html = document.documentElement;
  console.log("Hallo");
  if (html.getAttribute("data-theme") === "light") {
    html.setAttribute("data-theme", "dark");
  } else {
    html.setAttribute("data-theme", "light");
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
  const tage = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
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
      }
    });

    card.addEventListener("mouseleave", () => {
      const details = card.querySelector(".details");
      if (details) details.style.display = "none";
    });

    clone.querySelector(".Day").textContent = getWochentag(tag.datum);
    clone.querySelector(".Temperatur").textContent = `${Math.round(tag.temp)}°`;
    clone.querySelector(".img-weather-card").src = tag.icon_url;

    container.appendChild(clone);
  });
}

zeigeWoche("Moskau");
