export default function Sidebar() {
  return (
    <div className="w-64 bg-gradient-to-b from-indigo-500 to-blue-600 text-white p-6 flex flex-col">

      <h1 className="text-xl font-bold mb-8">🌍 UrbanPulse</h1>

      <nav className="space-y-4">
        <p className="cursor-pointer hover:opacity-80">Overview</p>
        <p className="cursor-pointer hover:opacity-80">Anomalies</p>
        <p className="cursor-pointer hover:opacity-80">Trends</p>
        <p className="cursor-pointer hover:opacity-80">Map</p>
        <p className="cursor-pointer hover:opacity-80">AI Insights</p>
      </nav>

    </div>
  );
}