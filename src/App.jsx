import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Overview from "./pages/Overview";

export default function App() {
  return (
    <div className="flex h-screen bg-slate-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Header */}
        <Header />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Overview />
        </main>

      </div>
    </div>
  );
}