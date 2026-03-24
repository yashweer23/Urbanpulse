export default function CityCard({ city }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition">

      <h2 className="text-xl font-semibold mb-3">{city.city}</h2>

      <p className="text-gray-600">🌡 {city.temperature}°C</p>
      <p className="text-gray-600">🌫 AQI: {city.aqi}</p>
      <p className="text-gray-600">💧 {city.humidity}%</p>
      <p className="text-gray-600">🌬 {city.wind_speed} km/h</p>

      {city.severity === "high" && (
        <p className="text-red-500 font-semibold mt-2">
          ⚠ High Anomaly
        </p>
      )}

    </div>
  );
}