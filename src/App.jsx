import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import TopStats from "./components/TopStats";
import PowerChart from "./components/PowerChart";
import TurbineTable from "./components/TurbineTable";
import GeoMap from "./components/GeoMap";

export default function App() {
  return (
    <div className="flex h-screen bg-[#101922] text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <TopBar />

        <main className="p-6 space-y-6 overflow-y-auto">
          <TopStats />

          <div className="bg-[#1b252e] rounded-xl p-5">
            <PowerChart />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#1b252e] rounded-xl p-5 md:col-span-2">
              <TurbineTable />
            </div>

            <div className="bg-[#1b252e] rounded-xl p-5">
              <GeoMap />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
