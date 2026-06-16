function WeatherCard({ weather }) {
  return (
    <div>
      <h2>
        {weather.location.name},
        {weather.location.country} 📍
      </h2>
      <img
        src={weather.current.condition.icon}
        alt="weather icon"
      />
      <h1>{weather.current.temp_c}°C</h1>
      <p>☁️ {weather.current.condition.text}</p>
      <p>💧 Humidity: {weather.current.humidity}%</p>
      <p>💨 Wind: {weather.current.wind_kph} kph</p>
      <p>👁️ Visibility: {weather.current.vis_km} km</p>
      <p>🌡️ Feels like: {weather.current.feelslike_c}°C</p>
    </div>
  )
}

export default WeatherCard