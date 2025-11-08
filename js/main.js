let API_KEY = "8a8ca272d6564a94bcb212958250711"; 

let searchForm = document.getElementById("searchForm");
let cityInput = document.getElementById("cityName");
let statusMsg = document.getElementById("statusMsg");
document.getElementById("year").textContent = new Date().getFullYear();

async function fetchWeather(city) {
  try {
    statusMsg.textContent = "Loading...";
    let geo = await fetch(`https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${city}`);
    let geoData = await geo.json();

    if (!geoData.length) {
      statusMsg.textContent = "City not found....";
      return;
    }

    let cityName = geoData[0].name;
    let res = await fetch(`
      https://api.weatherapi.com/v1/forecast.json?key=${API_KEY}&q=${cityName}&days=3&aqi=no&alerts=no
    `);
    let data = await res.json();

    renderWeather(data);
  } catch (err) {
    statusMsg.textContent = "Error loading weather.....";
  }
}

function renderWeather(data) {

  document.getElementById("city").textContent = data.location.name;
  document.getElementById("day1-Temp").textContent = data.current.temp_c + "°C";
  document.getElementById("day1-desc").textContent = data.current.condition.text;
  document.getElementById("day1-Icon").src = "https:" + data.current.condition.icon;

  
  let day2 = data.forecast.forecastday[1].day;
  document.getElementById("day2-deg").textContent = day2.maxtemp_c + "°C";
  document.getElementById("day2Night").textContent = day2.mintemp_c + "°C";
  document.getElementById("day2Desc").textContent = day2.condition.text;
  document.getElementById("day2Icon").src = "https:" + day2.condition.icon;

  let day3 = data.forecast.forecastday[2].day;
  document.getElementById("day3Temp").textContent = day3.maxtemp_c + "°C";
  document.getElementById("day3Night").textContent = day3.mintemp_c + "°C";
  document.getElementById("day3Desc").textContent = day3.condition.text;
  document.getElementById("day3Icon").src = "https:" + day3.condition.icon;

  statusMsg.textContent = "Updated ";
}

searchForm.addEventListener("keyup", (e) => {
  e.preventDefault();
  let city = cityInput.value.trim();
  if (!city) return;
  fetchWeather(city);
});

fetchWeather("Cairo");