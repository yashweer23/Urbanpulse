import { useEffect, useState } from "react";

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    setInterval(() => {
      setTime(new Date());
    }, 1000);
  }, []);

  return (
    <div className="bg-white px-6 py-4 flex justify-between items-center shadow-sm">

      <div className="flex items-center gap-4">
        <img
          src="https://i.pravatar.cc/100"
          className="w-12 h-12 rounded-full"
        />

        <div>
          <p className="text-sm text-gray-500">Good Evening 🌤</p>
          <h1 className="text-xl font-bold">Samuel Johnson</h1>
          <p className="text-xs text-gray-400">
            {time.toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="text-sm text-gray-500">
        {time.toLocaleTimeString()}
      </div>

    </div>
  );
}