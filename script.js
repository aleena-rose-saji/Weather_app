
async function getWeather() {

    // Get input value
    let city = document.getElementById('city').value.trim();

    let result = document.getElementById('result');
    let error = document.getElementById('error');

    // Clear previous weather and error
    result.innerHTML = "";
    error.innerHTML = "";

    // Check empty input
    if (city === "") {
        error.innerHTML = "Please enter a city name!";
        return;
    }

    // API key
    let apiKey = "5b4bee0ba241d092159faf007e166080";

    // Create API URL
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {

        // Fetch API
        let response = await fetch(url);

        // Convert response to JSON
        let data = await response.json();

        // Check API error
        if (!response.ok) {
            throw new Error(data.message);
        }

        // Display weather details
        result.innerHTML = `

            <div class="weather-card">

                <h2>📍 ${data.name}, ${data.sys.country}</h2>

                <h1>${Math.round(data.main.temp)}°C</h1>

                <h3>${data.weather[0].description}</h3>

                <div class="detail">
                    💧 Humidity
                    <h3>${data.main.humidity}%</h3>
                </div>

                <div class="detail">
                    💨 Wind Speed
                    <h3>${data.wind.speed} m/s</h3>
                </div>

                <div class="detail">
                    🌡️ Feels Like
                    <h3>${Math.round(data.main.feels_like)}°C</h3>
                </div>

                <div class="detail">
                    🌤️ Pressure
                    <h3>${data.main.pressure} hPa</h3>
                </div>

            </div>

        `;

    }

    catch (err) {

        error.innerHTML = "City not found. Please enter a valid city name.";

    }

}

// Allow Enter key to search
document.getElementById('city').addEventListener('keypress', function(event) {

    if (event.key === "Enter") {
        getWeather();
    }

});
