
async function getWeather() {
    let city = document.getElementById('city').value.trim();
    let result = document.getElementById('result');

    result.innerHTML = "";

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let apiKey = "5b4bee0ba241d092159faf007e166080";

    try {
        // Step 1: Get location coordinates
        let geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(city)},IN&limit=1&appid=${apiKey}`;

        let geoResponse = await fetch(geoUrl);
        let geoData = await geoResponse.json();

        if (!geoResponse.ok) {
            throw new Error(geoData.message || "Unable to find location");
        }

        if (geoData.length === 0) {
            throw new Error("City not found. Please try another name.");
        }

        let lat = geoData[0].lat;
        let lon = geoData[0].lon;

        // Step 2: Get weather using coordinates
        let weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        let response = await fetch(weatherUrl);
        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Unable to get weather");
        }

        // Step 3: Display weather
        result.innerHTML = `
            <h2>${data.name}</h2>
            <h1>${data.main.temp} °C</h1>
            <h3>${data.weather[0].description}</h3>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

    } catch (error) {
        result.innerHTML = `<p>${error.message}</p>`;
    }
}
