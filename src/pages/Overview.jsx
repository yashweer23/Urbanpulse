import { useEffect, useState } from "react";
import { getCurrent } from "../api/api";
import { mockData } from "../data/mockData";
import { transformData } from "../utils/adapter";

export default function Overview() {
  const USE_MOCK = true;

  const [data, setData] = useState(
    USE_MOCK ? mockData : []
  );

  useEffect(() => {
    if (!USE_MOCK) {
      getCurrent().then((res) => {
        setData(transformData(res.data));
      });
    }
  }, []);

  return (
    <div className="grid grid-cols-12 gap-6">

      {/* ================= WEATHER TABLE ================= */}
      <div className="col-span-12 bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 border border-white/40">

        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Weather Stations</h2>
          <span className="text-sm text-gray-400 cursor-pointer hover:text-blue-500">
            More →
          </span>
        </div>

        <table className="w-full text-sm table-fixed">
          <thead className="text-gray-500 border-b">
            <tr>
              <th className="py-3 text-left w-1/5">City</th>
              <th className="text-center w-1/5">Temp</th>
              <th className="text-center w-1/5">Humidity</th>
              <th className="text-center w-1/5">AQI</th>
              <th className="text-center w-1/5">Wind</th>
            </tr>
          </thead>

          <tbody>
            {data.map((c, i) => (
              <tr
                key={i}
                className="border-b hover:bg-white/40 transition h-14"
              >
                <td className="text-left font-medium">
                  {c.city}
                </td>

                <td className="text-center">
                  {c.temperature}°C
                </td>

                <td className="text-center">
                  {c.humidity}%
                </td>

                <td className="text-center">
                  <span
                    className={`px-3 py-1 rounded-md text-xs font-medium inline-block ${
                      c.aqi > 200
                        ? "bg-red-200 text-red-700"
                        : c.aqi > 100
                        ? "bg-yellow-200 text-yellow-700"
                        : "bg-green-200 text-green-700"
                    }`}
                  >
                    {c.aqi}
                  </span>
                </td>

                <td className="text-center">
                  {c.wind_speed} km/h
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ================= LEFT PANEL ================= */}
      <div className="col-span-12 lg:col-span-4 space-y-6">

        {/* AQI */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 shadow border border-white/40">
          <p className="text-sm text-gray-500 mb-1">
            Average AQI (Last 24h)
          </p>
          <h2 className="text-2xl font-bold">
            145 <span className="text-gray-400 text-base">(Moderate)</span>
          </h2>
        </div>

        {/* Alerts */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 shadow border border-white/40">
          <p className="text-sm text-gray-500 mb-1">Active Alerts</p>
          <h2 className="text-red-500 font-bold text-lg">
            3 High Priority
          </h2>
        </div>

        {/* Data */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 shadow border border-white/40">
          <p className="text-sm text-gray-500 mb-1">
            Data Points Collected
          </p>
          <h2 className="text-xl font-bold">1.2M</h2>
        </div>

        {/* Chart Placeholder */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-5 shadow border border-white/40">
          <p className="text-sm text-gray-500 mb-3">
            System Trend
          </p>

          <div className="h-24 bg-gradient-to-r from-indigo-200 to-blue-200 rounded-xl flex items-center justify-center text-gray-500">
            📊 Chart Coming
          </div>
        </div>

      </div>

      {/* ================= MAP ================= */}
      <div className="col-span-12 lg:col-span-5 bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-5 border border-white/40">

        <h2 className="font-bold mb-4">Map</h2>

        <div className="h-72 rounded-xl bg-gradient-to-br from-green-200 to-blue-200 flex items-center justify-center text-gray-600">
          🌍 Interactive Map Coming Soon
        </div>

      </div>

      {/* ================= WEATHER CARD ================= */}
      <div className="col-span-12 lg:col-span-3 rounded-2xl shadow-lg overflow-hidden relative bg-gradient-to-br from-indigo-500 to-blue-600 text-white p-6 flex flex-col">

        <p className="text-sm opacity-80 mb-2">
          📍 Delhi, India
        </p>

        <div className="flex items-start">
          <span className="text-6xl font-bold">18</span>
          <span className="text-xl ml-1 mt-2">°C</span>
        </div>

        <p className="mt-2 opacity-90">
          Partially Cloudy
        </p>

        <div className="mt-auto space-y-2 text-sm">
          <p>🌫 AQI: 245 (Poor)</p>
          <p>💧 Humidity: 75%</p>
          <p>🌬 Wind: 8 km/h</p>
        </div>

        {/* Decorative element */}
        <div className="absolute bottom-[-30px] right-[-30px] w-32 h-32 bg-yellow-400 rounded-full opacity-30"></div>

      </div>

    </div>
  );
}