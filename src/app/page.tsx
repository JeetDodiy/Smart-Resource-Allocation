import { ReportAnalyzer } from "@/components/ReportAnalyzer";
import { MapVisualization } from "@/components/MapVisualization";
import { VolunteerTable } from "@/components/VolunteerTable";
import { Bell, Search } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-8 pb-12">
      {/* Top Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-100">Global Overview</h1>
          <p className="text-slate-400 text-sm mt-1 font-medium">Real-time resource and crisis intelligence</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search reports or personnel..." 
              className="bg-[#111f38] border border-slate-700 text-sm text-slate-200 rounded-full pl-9 pr-4 py-2.5 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 w-64 md:w-80 shadow-inner"
            />
          </div>
          <button className="w-10 h-10 rounded-full bg-[#111f38] border border-slate-700 flex items-center justify-center relative hover:bg-slate-800 transition shadow-sm">
            <Bell className="w-4 h-4 text-slate-300" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-[#111f38]"></span>
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 h-full min-h-[400px]">
          <ReportAnalyzer />
        </div>

        <div className="lg:col-span-5 h-full min-h-[400px]">
          <MapVisualization />
        </div>
        
        <div className="lg:col-span-12 mt-2">
          <VolunteerTable />
        </div>
      </div>
    </div>
  );
}
