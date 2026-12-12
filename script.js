
async function getWeather() {
    let city = document.getElementById('city').value.trim();
    let result = document.getElementById('result');

    result.innerHTML = "";

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    let apiKey = "5b4bee0ba241d092159faf007e166080";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},IN&appid=${apiKey}&units=metric`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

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
