import { Map as MapIcon } from 'lucide-react';

export function MapVisualization() {
  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MapIcon className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-100">Live Territory Map</h2>
        </div>
        <div className="flex items-center gap-3 text-xs font-medium bg-[#0a1120] px-3 py-1.5 rounded-full border border-slate-700/50">
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span> Priority</div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Stable</div>
        </div>
      </div>
      
      <div className="flex-1 bg-[#0a1120]/50 rounded-lg border border-slate-700/30 relative overflow-hidden flex items-center justify-center min-h-[250px]">
        {/* Simulated Map Grid Background */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Heatmap points */}
        <div className="absolute top-[30%] left-[25%] group">
            <div className="w-24 h-24 bg-red-500/20 rounded-full blur-xl absolute -left-10 -top-10"></div>
            <div className="w-3 h-3 bg-red-500 rounded-full relative z-10 shadow-[0_0_10px_rgba(239,68,68,1)] border border-red-300"></div>
            <div className="absolute top-4 -left-10 bg-slate-800 text-xs px-2 py-1 rounded border border-red-500/30 opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20 pointer-events-none text-red-200">Sector 4 - Critical</div>
        </div>
        
        <div className="absolute top-[60%] left-[65%] group">
            <div className="w-16 h-16 bg-red-500/20 rounded-full blur-lg absolute -left-6 -top-6"></div>
            <div className="w-2.5 h-2.5 bg-red-500 rounded-full relative z-10 shadow-[0_0_10px_rgba(239,68,68,1)] border border-red-300 animate-pulse"></div>
            <div className="absolute top-4 -left-10 bg-slate-800 text-xs px-2 py-1 rounded border border-red-500/30 opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20 pointer-events-none text-red-200">Sector 9 - Evac</div>
        </div>
        
        <div className="absolute top-[20%] left-[60%] group">
            <div className="w-32 h-32 bg-emerald-500/10 rounded-full blur-xl absolute -left-14 -top-14"></div>
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full relative z-10 shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
            <div className="absolute top-4 -left-10 bg-slate-800 text-xs px-2 py-1 rounded border border-emerald-500/30 opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20 pointer-events-none text-emerald-200">Sector 2 - Secured</div>
        </div>
        
        <div className="absolute top-[70%] left-[30%]">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full blur-lg absolute -left-8 -top-8"></div>
            <div className="w-2 h-2 bg-emerald-500 rounded-full relative z-10 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
        </div>

        {/* Map UI overlays */}
        <div className="absolute bottom-3 right-3 flex flex-col gap-1">
          <button className="w-8 h-8 bg-slate-800/80 border border-slate-600 rounded flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition">
            +
          </button>
          <button className="w-8 h-8 bg-slate-800/80 border border-slate-600 rounded flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition">
            -
          </button>
        </div>
      </div>
    </div>
  );
}
