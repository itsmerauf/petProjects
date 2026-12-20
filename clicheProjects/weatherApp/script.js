const search = document.querySelector("#searchBar");
const searchBtn = document.querySelector("#submitSearch");
const switchBtn = document.querySelector("#celToFahr");
const cel = document.querySelector("#celsius");
const fahr = document.querySelector("#fahrenheit");
const tableHeader = document.querySelector("caption");
const forecastTable = document.querySelector("table");
const tableBody = document.querySelector("tbody");
const forecastInfo = document.querySelector(".forecastDetails");

let isCelsius = true;
let weatherData = null;

switchBtn.addEventListener("click", () => {
  isCelsius = !isCelsius;

  cel.style.fontWeight = isCelsius ? "bold" : "normal";
  cel.style.color = isCelsius ? "var(--accent)" : "var(--text-secondary)";
  fahr.style.fontWeight = isCelsius ? "normal" : "bold";
  fahr.style.color = isCelsius ? "var(--text-secondary)" : "var(--accent)";

  if (weatherData) {
    displayWeather();
  }
});
searchBtn.addEventListener("click", getWeather);
search.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  try {
    searchBtn.disabled = true;
    tableHeader.textContent = "Loading weather...";

    const location = search.value.trim().toLowerCase();
    const apiKey = "a8d13448e83642a2944150504262811";
    const response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}`);

    if (!response.ok) {
      throw new Error(`HTTPS error: ${response.status}`);
    }
    
    const forecastData = await response.json();
    tableHeader.textContent = forecastData.location.name;
    weatherData = forecastData;
    
    displayWeather();
    
    const weatherInfoCelsius = [
      [forecastData.location.name],
      [forecastData.location.localtime],
      [`${forecastData.current.temp_c}°C`],
      [`${forecastData.current.feelslike_c}°C`],
      [forecastData.current.condition.text]
    ];
   
    const weatherInfoFahrenheit = [
      [forecastData.location.name],
      [forecastData.location.localtime],
      [`${forecastData.current.temp_f}°F`],
      [`${forecastData.current.feelslike_f}°F`],
      [forecastData.current.condition.text]
    ];

    const weatherInfo = isCelsius ? weatherInfoCelsius : weatherInfoFahrenheit;

    forecastInfo.replaceChildren();

    weatherInfo.forEach(([value]) => {
      const tdValue = document.createElement("td");

      tdValue.textContent = value;

      forecastInfo.appendChild(tdValue);
    })
  } 
  
  catch (error) {
    console.error(error);
    tableHeader.textContent = "Could not retrieve weather data.";
    forecastInfo.replaceChildren();
  } 
  
  finally {
    searchBtn.disabled = false;
  }
}

function displayWeather() {
  if (!weatherData) return;

  tableHeader.textContent = weatherData.location.name;

  const displayData = [
    [weatherData.location.name],
    [weatherData.location.localtime],
    [
      isCelsius
        ? `${weatherData.current.temp_c}°C`
        : `${weatherData.current.temp_f}°F`
    ],
    [
      isCelsius
        ? `${weatherData.current.feelslike_c}°C`
        : `${weatherData.current.feelslike_f}°F`
    ],
    [weatherData.current.condition.text]
  ];

  forecastInfo.replaceChildren();

  displayData.forEach(([value]) => {
    const tdValue = document.createElement("td");
    tdValue.textContent = value;
    forecastInfo.appendChild(tdValue);
  });
}

