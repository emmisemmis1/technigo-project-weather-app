const weather = document.getElementById("weather");
const temperature = document.getElementById("temperature");
const sunrise = document.getElementById("sunrise")
const sunset = document.getElementById("sunset")
const weatherIcon = document.getElementById("weather-icon");
const message = document.getElementById("message")

function fetchWeatherData() {

fetch('https://api.openweathermap.org/data/2.5/weather?q=Stockholm,Sweden&units=metric&APPID=46f126407373eb2aae971641263414c7')
.then(response => response.json())
  .then(data => {
    console.log(data);
  });
}

function fetchCurrentWeather() {
  fetch('https://api.openweathermap.org/data/2.5/weather?q=Stockholm,Sweden&units=metric&appid=46f126407373eb2aae971641263414c7')
    .then(response => response.json())
    .then(data => {
      const currentWeather = data.weather[0].main;

      console.log(data);

      weather.innerHTML = currentWeather;
      temperature.innerHTML = `${Math.round(data.main.temp * 10) / 10}°C`;

      if (currentWeather === "Clear") {
        message.innerHTML = "Get your sunnies on. Stockholm is looking rather great today";
        document.body.style.backgroundColor = "#F7E9B9"; // Yellow
        message.style.color = "#2A5510"; // Green
        weatherIcon.innerHTML = "☀️";
      } else if (currentWeather === "Rain") {
        message.innerHTML = "Don’t forget your umbrella. It’s wet in Stockholm today.";
        document.body.style.font = "#BDE8FA"; // Blue
        message.style.color = "#164A68"; // Dark blue
        weatherIcon.innerHTML = "☂️";
      } else if (currentWeather === "Clouds") {
        message.innerHTML = "Light a fire and get cosy. Stockholm is looking grey today.";
        document.body.style.backgroundColor = "#F9FDFE"; // Grey 
        message.style.color = "#F47775"; // Orange
        weatherIcon.innerHTML = "☁️";
      } else if (currentWeather === "Snow") {
        message.innerHTML = "Time to build a snowman!";
        document.body.style.backgroundColor = "#FFFFFF"; // White
        message.style.color = "#2A5510"; // Green
        weatherIcon.innerHTML = "❄️";
      } else {
        message.innerHTML = "Have a nice day!";
        document.body.style.backgroundColor = "#FFFFFF"; // White
        message.style.color = "#2A5510"; // Green
      }
    });
}

fetchCurrentWeather();

function fetchSunriseTime() {
    fetch("https://api.openweathermap.org/data/2.5/weather?q=Stockholm,Sweden&units=metric&appid=46f126407373eb2aae971641263414c7")
        .then(response => response.json())
        .then(data => {
            const sunriseTime = data.sys.sunrise;
            const sunriseDate = new Date(sunriseTime * 1000);

            const time = sunriseDate.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

            sunrise.innerHTML = `Sunrise ${time}`;
        });
}

fetchSunriseTime();


function fetchSunsetTime() {
    fetch("https://api.openweathermap.org/data/2.5/weather?q=Stockholm,Sweden&units=metric&appid=46f126407373eb2aae971641263414c7")
        .then(response => response.json())
        .then(data => {
            const sunsetTime = data.sys.sunset;
            const sunsetDate = new Date(sunsetTime * 1000);

            const time = sunsetDate.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            });

            sunset.innerHTML = `Sunset ${time}`;
        });
}

fetchSunsetTime();



function fetchWeeklyWeather() {

    fetch("https://api.openweathermap.org/data/2.5/forecast?q=Stockholm,Sweden&units=metric&appid=46f126407373eb2aae971641263414c7")
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not fetch weather data");
            }
            return response.json();
        })
        .then(data => {

            const days = {};

            data.list.forEach(item => {

                const date = item.dt_txt.split(" ")[0];

                if (!days[date]) {
                    days[date] = {
                        min: item.main.temp_min,
                        max: item.main.temp_max
                    };
                } else {
                    days[date].min = Math.min(
                        days[date].min,
                        item.main.temp_min
                    );

                    days[date].max = Math.max(
                        days[date].max,
                        item.main.temp_max
                    );
                }
            });

            const dayIds = [
                "day-one",
                "day-two",
                "day-three",
                "day-four",
                "day-five"
            ];

            const dates = Object.keys(days).slice(0, 5);

            dates.forEach((date, index) => {

                const weatherDate = new Date(date + "T12:00:00");

                let dayName = weatherDate.toLocaleDateString("sv-SE", {
                    weekday: "long"
                });

                if (index === 0) dayName = "idag";
                if (index === 1) dayName = "imorgon";

                const min = Math.round(days[date].min);
                const max = Math.round(days[date].max);

                document.getElementById(dayIds[index]).innerHTML =
                    `${dayName}: ${min}°C / ${max}°C`;

            });

        })
        .catch(error => {
            console.error("Weather error:", error);
        });
}

fetchWeeklyWeather();
