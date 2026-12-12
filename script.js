
async function getWeather() {

    // Get city name from input field
    let city = document.getElementById('city').value.trim();

    let result = document.getElementById('result');

    // Clear previous result
    result.innerHTML = "";

    // Check empty input
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    // API key
    let apiKey = "5b4bee0ba241d092159faf007e166080";

    // API URL
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {

        // API call
        let response = await fetch(url);

        // Convert response into JSON
        let data = await response.json();

        // Check API error
        if (!response.ok) {
            throw new Error(data.message);
        }

        // Display weather details
        document.getElementById('result').innerHTML = `

            <h2>${data.name}</h2>

            <h1>${data.main.temp} °C</h1>

            <h3>${data.weather[0].description}</h3>

            <p>Humidity: ${data.main.humidity}%</p>

            <p>Wind Speed: ${data.wind.speed} m/s</p>

        `;

    }

    catch (error) {

        document.getElementById('result').innerHTML =
            `<p>${error.message}</p>`;

    }
}
