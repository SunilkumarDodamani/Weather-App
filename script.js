const API_KEY = "2ddc587ef5f643e8bba202016250409"; 
const cityInput = document.getElementById("cityInput");
const getWeatherBtn = document.getElementById("getWeatherBtn");
const weatherCard = document.getElementById("weatherCard");
const errorMsg = document.getElementById("errorMsg");

const darkModeBtn = document.getElementById("darkModeBtn");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const unitToggleBtn = document.getElementById("unitToggleBtn");

let isCelsius = true; // default unit

// Fetch Weather from API
async function fetchWeather(city) {
  try {
    errorMsg.textContent = "";
    weatherCard.classList.add("hidden");
    getWeatherBtn.textContent = "Loading...";

    const res = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
    );

    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    displayWeather(data);

    localStorage.setItem("lastCity", city);
  } catch (err) {
    errorMsg.textContent = err.message;
  } finally {
    getWeatherBtn.textContent = "Get Weather";
  }
}

// Display weather on card
function displayWeather(data) {
  const { location, current } = data;
  let temp = isCelsius ? current.temp_c : current.temp_f;

  weatherCard.innerHTML = `
    <h2>${location.name}, ${location.country}</h2>
    <h3>${temp.toFixed(1)} ${isCelsius ? "°C" : "°F"}</h3>
    <p>${current.condition.text}</p>
    <img src="${current.condition.icon}" alt="${current.condition.text}">
    <p>Humidity: ${current.humidity}%</p>
    <p>Wind: ${current.wind_kph} kph</p>
  `;
  weatherCard.classList.remove("hidden");
}

// Button actions
getWeatherBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
});

clearHistoryBtn.addEventListener("click", () => {
  localStorage.removeItem("lastCity");
  cityInput.value = "";
  weatherCard.classList.add("hidden");
});

unitToggleBtn.addEventListener("click", () => {
  isCelsius = !isCelsius;
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) fetchWeather(lastCity);
});

// Load saved settings on refresh
window.onload = () => {
  const lastCity = localStorage.getItem("lastCity");
  const darkMode = localStorage.getItem("darkMode") === "true";

  if (darkMode) document.body.classList.add("dark");

  if (lastCity) {
    cityInput.value = lastCity;
    fetchWeather(lastCity);
  }
};
