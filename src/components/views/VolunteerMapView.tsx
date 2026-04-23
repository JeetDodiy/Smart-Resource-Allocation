"use client";

import { Map as MapIcon } from 'lucide-react';
import { useState } from 'react';

const mapZones = [
  { id: 'zone-1', x: '25%', y: '30%', color: 'red', name: 'Dr. Sarah Jenkins', status: 'On-Mission', role: 'Trauma Care' },
  { id: 'zone-2', x: '65%', y: '60%', color: 'emerald', name: 'David Chen', status: 'Available', role: 'Supply Comm' },
  { id: 'zone-3', x: '60%', y: '20%', color: 'emerald', name: 'Elena Rodriguez', status: 'Available', role: 'Search & Rescue' },
  { id: 'zone-4', x: '30%', y: '70%', color: 'red', name: 'Marcus Johnson', status: 'On-Mission', role: 'Field Medic' },
  { id: 'zone-5', x: '45%', y: '45%', color: 'red', name: 'Ahmed Rahman', status: 'On-Mission', role: 'Logistics' },
  { id: 'zone-6', x: '75%', y: '35%', color: 'emerald', name: 'Lisa Vance', status: 'Available', role: 'Triage' },
];

export function VolunteerMapView() {
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);

  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 flex flex-col h-full relative overflow-hidden animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className="flex items-center gap-2">
          <MapIcon className="w-6 h-6 text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-100">Global Volunteer Fleet Map</h2>
        </div>
        <div className="flex items-center gap-4 text-xs font-medium bg-[#0a1120] px-4 py-2 rounded-full border border-slate-700/50">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span> 
            <span className="text-slate-300">On-Mission</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span> 
            <span className="text-slate-300">Available</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 bg-[#0a1120]/80 rounded-xl border border-slate-700/30 relative overflow-hidden flex items-center justify-center mt-2 shadow-inner">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="1000" height="1000" fill="url(#grid)" />
            
            {/* High-Quality Sector Polygons */}
            <path d="M100,100 L300,150 L250,400 L50,350 Z" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.2)" strokeWidth="2" />
            <path d="M300,150 L600,100 L700,300 L250,400 Z" fill="rgba(59,130,246,0.05)" stroke="rgba(59,130,246,0.2)" strokeWidth="2" />
            <path d="M600,100 L900,150 L950,500 L700,300 Z" fill="rgba(239,68,68,0.05)" stroke="rgba(239,68,68,0.2)" strokeWidth="2" />
            <path d="M250,400 L700,300 L800,700 L300,800 Z" fill="rgba(245,158,11,0.05)" stroke="rgba(245,158,11,0.2)" strokeWidth="2" />
            <path d="M50,350 L250,400 L300,800 L100,900 Z" fill="rgba(139,92,246,0.05)" stroke="rgba(139,92,246,0.2)" strokeWidth="2" />
            <path d="M800,700 L950,500 L980,850 L750,950 Z" fill="rgba(236,72,153,0.05)" stroke="rgba(236,72,153,0.2)" strokeWidth="2" />
          </svg>
        </div>
        
        {mapZones.map((zone) => {
          const isOnMission = zone.status === 'On-Mission';
          const bgBlurColor = isOnMission ? 'bg-red-500/20' : 'bg-emerald-500/10';
          const dotColor = isOnMission ? 'bg-red-500 border-red-400' : 'bg-emerald-500 border-emerald-400';
          const shadowColor = isOnMission ? 'shadow-[0_0_15px_rgba(239,68,68,0.8)]' : 'shadow-[0_0_10px_rgba(16,185,129,0.5)]';
          const isHovered = hoveredZone === zone.id;
          
          return (
            <div 
              key={zone.id}
              className="absolute group"
              style={{ top: zone.y, left: zone.x }}
              onMouseEnter={() => setHoveredZone(zone.id)}
              onMouseLeave={() => setHoveredZone(null)}
            >
              <div className={`w-24 h-24 ${bgBlurColor} rounded-full blur-2xl absolute -left-12 -top-12 transition-all duration-300 ${isHovered ? 'scale-150 opacity-100' : 'opacity-60'}`}></div>
              
              <div className={`w-3.5 h-3.5 ${dotColor} rounded-full relative z-10 ${shadowColor} border-2 cursor-pointer transition-all duration-300 hover:scale-150 ${isOnMission ? 'animate-pulse ring-4 ring-red-500/30' : ''}`}></div>
              
              <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-[#0a1120] rounded-lg border border-slate-600 shadow-2xl p-3 w-48 transition-all duration-200 z-50 pointer-events-none ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                <p className="text-sm font-bold text-slate-100 truncate">{zone.name}</p>
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-2">{zone.role}</p>
                
                <div className={`text-[11px] font-bold uppercase tracking-wider px-2 py-1 inline-flex items-center gap-1.5 rounded-sm border ${isOnMission ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'}`}>
                  {isOnMission ? (
                    <><span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span> {zone.status}</>
                  ) : (
                    <><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> {zone.status}</>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
