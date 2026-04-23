import { Map as MapIcon } from 'lucide-react';
import { CrisisState } from '@/lib/types';

const mapZones = [
  { id: 'sector-4', type: 'Trauma Care', location: 'Sector 4', urgency: 'Critical', x: '25%', y: '30%', color: 'red' },
  { id: 'sector-9', type: 'Search & Rescue', location: 'Sector 9', urgency: 'Evac', x: '65%', y: '60%', color: 'red' },
  { id: 'sector-2', type: 'Supply Comm', location: 'Sector 2', urgency: 'Secured', x: '60%', y: '20%', color: 'emerald' },
  { id: 'sector-5', type: 'Trauma Care', location: 'Sector 5', urgency: 'Stable', x: '30%', y: '70%', color: 'emerald' }
];

export function MapVisualization({ activeCrisis, onZoneSelect }: { activeCrisis?: CrisisState, onZoneSelect?: (zone: CrisisState) => void }) {
  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 flex flex-col h-full relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-4 relative z-10">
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
        {mapZones.map((zone) => {
          const isActive = activeCrisis?.id === zone.id;
          const bgBlurColor = zone.color === 'red' ? 'bg-red-500/20' : 'bg-emerald-500/10';
          const dotColor = zone.color === 'red' ? 'bg-red-500 border-red-300' : 'bg-emerald-500 border-emerald-300';
          const shadowColor = zone.color === 'red' ? 'shadow-[0_0_10px_rgba(239,68,68,1)]' : 'shadow-[0_0_10px_rgba(16,185,129,0.8)]';
          const ringColor = zone.color === 'red' ? 'ring-red-500/50' : 'ring-emerald-500/50';
          const textColor = zone.color === 'red' ? 'text-red-200 border-red-500/30' : 'text-emerald-200 border-emerald-500/30';
          
          return (
            <div 
              key={zone.id}
              className="absolute group cursor-pointer"
              style={{ top: zone.y, left: zone.x }}
              onClick={() => onZoneSelect?.(zone)}
            >
              <div className={`w-24 h-24 ${bgBlurColor} rounded-full blur-xl absolute -left-10 -top-10 transition-all duration-300 ${isActive ? 'scale-125 opacity-100' : 'opacity-70 group-hover:scale-110 group-hover:opacity-100'}`}></div>
              
              <div className={`w-3 h-3 ${dotColor} rounded-full relative z-10 ${shadowColor} border transition-all duration-300 ${isActive ? `ring-4 ${ringColor} animate-pulse scale-125` : 'hover:scale-125'}`}></div>
              
              <div className={`absolute top-4 -left-10 bg-slate-800 text-xs px-2 py-1 rounded border transition whitespace-nowrap z-20 pointer-events-none ${textColor} ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                {zone.location} - {zone.urgency}
              </div>
            </div>
          );
        })}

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
