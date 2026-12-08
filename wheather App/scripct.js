
const cityInput = document.getElementById("cityInput");
const searchButton = document.getElementById("searchButton");
const weatherResult = document.getElementById("weatherResult");

searchButton.addEventListener("click", getWeather);

cityInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const city = cityInput.value.trim();

  if (city === "") {
    weatherResult.innerHTML =
      '<p class="message">Plz enter the city name.</p>';
    return;
  }

  weatherResult.textContent = "Weather loading...";

  try {
    // City ka latitude aur longitude dhoondhte hain
    const locationUrl =
      "https://geocoding-api.open-meteo.com/v1/search" +
      `?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const locationResponse = await fetch(locationUrl);

    if (!locationResponse.ok) {
      throw new Error("Location search failed");
    }

    const locationData = await locationResponse.json();

    if (!locationData.results || locationData.results.length === 0) {
      weatherResult.innerHTML =
        '<p class="message">City nahi mili. Naam check karke try karo.</p>';
      return;
    }

    const location = locationData.results[0];

    // Coordinates ka use karke current weather mangwate hain
    const weatherUrl =
      "https://api.open-meteo.com/v1/forecast" +
      `?latitude=${location.latitude}` +
      `&longitude=${location.longitude}` +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m";

    const weatherResponse = await fetch(weatherUrl);

    if (!weatherResponse.ok) {
      throw new Error("Weather request failed");
    }

    const weatherData = await weatherResponse.json();
    const weather = weatherData.current;

    weatherResult.innerHTML = `
      <h2>${location.name}, ${location.country}</h2>
      <p>🌡️ Temperature: <strong>${weather.temperature_2m}°C</strong></p>
      <p>💧water Humidity: <strong>${weather.relative_humidity_2m}%</strong></p>
      <p>🍃 Wind speed: <strong>${weather.wind_speed_10m} km/h</strong></p>
    `;
  } catch (error) {
    weatherResult.innerHTML =
      '<p class="message">Check Internet Connection . try again...</p>';
  }
}