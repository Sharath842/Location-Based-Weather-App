const apiKey = "cfc4d29bee790599369da13f497c1337";  // Replace with your OpenWeatherMap API key
const weatherDiv = document.getElementById("weather");

// Function to fetch weather by city
async function getWeather() {
  const city = document.getElementById("cityInput").value;
  if (!city) {
    weatherDiv.innerHTML = "<p>Please enter a city name.</p>";
    return;
  }
  await fetchWeatherByCity(city);
}

// Function to fetch weather using geolocation
function getLocationWeather() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      await fetchWeatherByCoords(latitude, longitude);
    }, () => {
      weatherDiv.innerHTML = "<p>Location access denied.</p>";
    });
  } else {
    weatherDiv.innerHTML = "<p>Geolocation is not supported by this browser.</p>";
  }
}

// Fetch weather by city name
async function fetchWeatherByCity(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("City not found.");
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherDiv.innerHTML = `<p>${error.message}</p>`;
  }
}

// Fetch weather by latitude and longitude
async function fetchWeatherByCoords(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    weatherDiv.innerHTML = `<p>Failed to get weather for your location.</p>`;
  }
}

// Display weather details
function displayWeather(data) {
  const { name, main, weather } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  weatherDiv.innerHTML = `
    <h3>${name}</h3>
    <p>🌡️ ${main.temp} °C</p>
    <p>${weather[0].description}</p>
    <img src="${iconUrl}" alt="Weather icon">
  `;
}
