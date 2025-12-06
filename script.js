// Sample weather data (UI only - no API calls)
const sampleWeatherData = {
  'tirane': {
    city: 'Tirana',
    temp: 18,
    feelsLike: 17,
    humidity: 68,
    windSpeed: 10,
    description: 'Partly Cloudy',
    icon: '⛅',
    forecast: [
      { day: 'Tue', icon: '🌤️', temp: 19 },
      { day: 'Wed', icon: '☀️', temp: 21 },
      { day: 'Thu', icon: '⛅', temp: 17 },
      { day: 'Fri', icon: '🌧️', temp: 15 },
      { day: 'Sat', icon: '☁️', temp: 16 }
    ]
  },
  'new york': {
    city: 'New York',
    temp: 22,
    feelsLike: 24,
    humidity: 65,
    windSpeed: 12,
    description: 'Sunny',
    icon: '☀️',
    forecast: [
      { day: 'Tue', icon: '🌤️', temp: 20 },
      { day: 'Wed', icon: '⛅', temp: 18 },
      { day: 'Thu', icon: '🌧️', temp: 15 },
      { day: 'Fri', icon: '☀️', temp: 23 },
      { day: 'Sat', icon: '🌤️', temp: 21 }
    ]
  },
  'london': {
    city: 'London',
    temp: 15,
    feelsLike: 14,
    humidity: 75,
    windSpeed: 18,
    description: 'Cloudy',
    icon: '☁️',
    forecast: [
      { day: 'Tue', icon: '🌧️', temp: 13 },
      { day: 'Wed', icon: '⛅', temp: 14 },
      { day: 'Thu', icon: '☁️', temp: 15 },
      { day: 'Fri', icon: '🌤️', temp: 16 },
      { day: 'Sat', icon: '☀️', temp: 17 }
    ]
  },
  'tokyo': {
    city: 'Tokyo',
    temp: 28,
    feelsLike: 30,
    humidity: 55,
    windSpeed: 8,
    description: 'Partly Cloudy',
    icon: '🌤️',
    forecast: [
      { day: 'Tue', icon: '☀️', temp: 29 },
      { day: 'Wed', icon: '🌤️', temp: 27 },
      { day: 'Thu', icon: '⛅', temp: 25 },
      { day: 'Fri', icon: '🌧️', temp: 23 },
      { day: 'Sat', icon: '☀️', temp: 26 }
    ]
  },
  'paris': {
    city: 'Paris',
    temp: 18,
    feelsLike: 17,
    humidity: 70,
    windSpeed: 15,
    description: 'Partly Cloudy',
    icon: '⛅',
    forecast: [
      { day: 'Tue', icon: '🌤️', temp: 19 },
      { day: 'Wed', icon: '☀️', temp: 20 },
      { day: 'Thu', icon: '⛅', temp: 18 },
      { day: 'Fri', icon: '🌧️', temp: 16 },
      { day: 'Sat', icon: '☁️', temp: 17 }
    ]
  }
};

// Get current date
function getCurrentDate() {
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  return now.toLocaleDateString('en-US', options);
}

// Update weather display
function updateWeather(city) {
  const cityLower = city.toLowerCase();
  const weather = sampleWeatherData[cityLower] || sampleWeatherData['tirane'];
  
  document.getElementById('cityName').textContent = weather.city;
  document.getElementById('date').textContent = getCurrentDate();
  document.getElementById('temp').textContent = weather.temp;
  document.getElementById('feelsLike').textContent = `${weather.feelsLike}°C`;
  document.getElementById('humidity').textContent = `${weather.humidity}%`;
  document.getElementById('windSpeed').textContent = `${weather.windSpeed} km/h`;
  document.getElementById('weatherDesc').textContent = weather.description;
  
  // Update weather icon
  const tempMain = document.querySelector('.temp-main').parentElement;
  const iconElement = tempMain.querySelector('.weather-icon');
  iconElement.textContent = weather.icon;
  
  // Update forecast
  const forecastGrid = document.getElementById('forecastGrid');
  forecastGrid.innerHTML = weather.forecast.map(item => `
    <div class="forecast-item">
      <p class="forecast-day">${item.day}</p>
      <p class="forecast-icon">${item.icon}</p>
      <p class="forecast-temp">${item.temp}°C</p>
    </div>
  `).join('');
  
  // Add animation
  const weatherCard = document.querySelector('.weather-card');
  weatherCard.style.animation = 'none';
  setTimeout(() => {
    weatherCard.style.animation = 'fadeIn 0.5s ease';
  }, 10);
}

// Search functionality
document.getElementById('searchBtn').addEventListener('click', () => {
  const city = document.getElementById('cityInput').value.trim();
  if (city) {
    updateWeather(city);
    document.getElementById('cityInput').value = '';
  }
});

document.getElementById('cityInput').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('searchBtn').click();
  }
});

// Initialize with default city
updateWeather('tirane');

