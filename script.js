const searchBtn = document.getElementById("searchBtn");
const refreshBtn = document.getElementById("refreshBtn");
const cityInput = document.getElementById("cityInput");
const loading = document.getElementById("loading");

const cityName = document.getElementById("cityName");
const temperature = document.querySelector(".temperature");
const humidity = document.querySelector(".humidity");
const condition = document.querySelector(".condition");
const weatherIcon = document.getElementById("weatherIcon");

const API_KEY = "a0067f87ab6c9e22040b7e45b00a5f03";

let lastCity = "";

function fetchWeather(city) {
    if (!city) return;

    lastCity = city;

    loading.style.display = "block";
    weatherIcon.style.display = "none";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("City not found");
            }
            return response.json();
        })
        .then(data => {
            cityName.textContent = data.name;
            temperature.textContent = `Temperature: ${data.main.temp}°C`;
            humidity.textContent = `Humidity: ${data.main.humidity}%`;
            condition.textContent = `Condition: ${data.weather[0].main}`;

            const iconCode = data.weather[0].icon;
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
            weatherIcon.style.display = "block";
        })

        .catch(() => {
            cityName.textContent = "City not found";
            temperature.textContent = "Temperature: --°C";
            humidity.textContent = "Humidity: --%";
            condition.textContent = "Condition: --";
            weatherIcon.style.display = "none";
            alert("City not found!");
        })

        .finally(() => {
            loading.style.display = "none";
        });
}
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    fetchWeather(city);
});

refreshBtn.addEventListener("click", () => {
    if (lastCity) {
        fetchWeather(lastCity);
    }
});
