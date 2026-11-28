// Maps Open-Meteo weather codes to a short text description and emoji icon
function getWeatherInfo(code) {
  if (code === 0) return { text: 'Clear sky', icon: '☀️' };
  if (code === 1) return { text: 'Mainly clear', icon: '🌤️' };
  if (code === 2) return { text: 'Partly cloudy', icon: '⛅' };
  if (code === 3) return { text: 'Overcast', icon: '☁️' };
  if (code === 45 || code === 48) return { text: 'Foggy', icon: '🌫️' };
  if (code >= 51 && code <= 57) return { text: 'Drizzle', icon: '🌦️' };
  if (code >= 61 && code <= 67) return { text: 'Rainy', icon: '🌧️' };
  if (code >= 71 && code <= 77) return { text: 'Snowy', icon: '❄️' };
  if (code >= 80 && code <= 82) return { text: 'Rain showers', icon: '🌧️' };
  if (code === 85 || code === 86) return { text: 'Snow showers', icon: '❄️' };
  if (code >= 95 && code <= 99) return { text: 'Thunderstorm', icon: '⛈️' };
  return { text: 'Cloudy', icon: '☁️' };
}

// Displays weather information for the searched city
function WeatherCard({ weather }) {
  const info = getWeatherInfo(weather.weatherCode);

  return (
    <div className="weather-card">
      <h2 className="city-name">
        {weather.city}
        {weather.country ? `, ${weather.country}` : ''}
      </h2>

      <div className="weather-icon" aria-hidden="true">
        {info.icon}
      </div>

      <p className="temperature">{weather.temperature}°C</p>
      <p className="condition">{info.text}</p>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{weather.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{weather.windSpeed} km/h</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;

