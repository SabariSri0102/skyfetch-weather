// Your OpenWeatherMap API Key
const API_KEY = '1691327e4acc9a6624582bd5e593bd01';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Function to fetch weather data using async/await
async function getWeather(city) {

    // Build the complete URL
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        // Use await with axios
        const response = await axios.get(url);

        // Log response for debugging
        console.log('Weather Data:', response.data);

        // Call displayWeather
        displayWeather(response.data);

    } catch (error) {
        // Handle error
        console.error('Error fetching weather:', error);
        showError();
    }
}

// Function to display weather data
function displayWeather(data) {

    // Extract required data
    const cityName = data.name;
    const temperature = Math.round(data.main.temp);
    const description = data.weather[0].description;
    const icon = data.weather[0].icon;

    const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    // Create HTML to display
    const weatherHTML = `
        <div class="weather-info">
            <h2 class="city-name">${cityName}</h2>
            <img src="${iconUrl}" alt="${description}" class="weather-icon">
            <div class="temperature">${temperature}°C</div>
            <p class="description">${description}</p>
        </div>
    `;

    // Display on page
    document.getElementById('weather-display').innerHTML = weatherHTML;
}

// Function to show error message
function showError() {
    document.getElementById('weather-display').innerHTML =
        '<p class="loading">Could not fetch weather data. Please try again.</p>';
}

// Call the function when page loads
getWeather('London');