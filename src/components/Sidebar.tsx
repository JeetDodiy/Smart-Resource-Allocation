import { Map, ShieldAlert, BrainCircuit, Activity } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 bg-[#0a1120] border-r border-[#1e293b] flex flex-col h-screen sticky top-0 hidden md:flex shrink-0">
      <div className="p-5 border-b border-[#1e293b]">
        <div className="flex items-center gap-3">
          <BrainCircuit className="text-emerald-500 w-8 h-8" />
          <h1 className="text-lg font-bold text-slate-100 tracking-wide">
            Orchestrator<span className="text-emerald-500">AI</span>
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-2 uppercase tracking-wider font-semibold">NGO Command Center</p>
      </div>
      <nav className="flex-1 p-4 flex flex-col gap-2">
        <a href="#" className="flex items-center gap-3 px-4 py-3 bg-[#111f38] text-slate-100 rounded-lg border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)] transition-all">
          <Activity className="w-5 h-5 text-emerald-500" />
          <span className="font-medium">Dashboard</span>
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-slate-100 hover:bg-[#111f38] rounded-lg transition-colors group">
          <ShieldAlert className="w-5 h-5 group-hover:text-red-400 transition-colors" />
          <span className="font-medium">Crisis Reports</span>
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-slate-100 hover:bg-[#111f38] rounded-lg transition-colors">
          <Map className="w-5 h-5" />
          <span className="font-medium">Volunteer Map</span>
        </a>
        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-slate-100 hover:bg-[#111f38] rounded-lg transition-colors">
          <BrainCircuit className="w-5 h-5" />
          <span className="font-medium">AI Optimization</span>
        </a>
      </nav>
      <div className="p-4 border-t border-[#1e293b]">
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold shadow-sm">
            CO
          </div>
          <div>
            <p className="text-sm font-medium text-slate-200">Cmd Officer</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Online</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
