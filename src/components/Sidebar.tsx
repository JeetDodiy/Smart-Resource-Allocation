import { Map, ShieldAlert, BrainCircuit, Activity } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export type ViewType = 'dashboard' | 'reports' | 'map' | 'ai';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
}

export function Sidebar({ currentView, setCurrentView }: SidebarProps) {
  const getLinkClasses = (view: ViewType) => {
    return twMerge(
      'flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer group',
      currentView === view 
        ? 'bg-[#111f38] text-slate-100 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
        : 'text-slate-400 hover:text-slate-100 hover:bg-[#111f38] border border-transparent'
    );
  };

  return (
    <aside className="w-64 bg-[#0a1120] border-r border-[#1e293b] flex flex-col h-screen sticky top-0 hidden md:flex shrink-0 z-50">
      <div className="p-5 border-b border-[#1e293b]">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentView('dashboard')}>
          <BrainCircuit className="text-emerald-500 w-8 h-8" />
          <h1 className="text-lg font-bold text-slate-100 tracking-wide">
            Orchestrator<span className="text-emerald-500">AI</span>
          </h1>
        </div>
        <p className="text-xs text-slate-400 mt-2 uppercase tracking-wider font-semibold">NGO Command Center</p>
      </div>
      
      <nav className="flex-1 p-4 flex flex-col gap-2">
        <div onClick={() => setCurrentView('dashboard')} className={getLinkClasses('dashboard')}>
          <Activity className={clsx("w-5 h-5", currentView === 'dashboard' ? "text-emerald-500" : "group-hover:text-emerald-400 transition-colors")} />
          <span className="font-medium">Dashboard</span>
        </div>
        <div onClick={() => setCurrentView('reports')} className={getLinkClasses('reports')}>
          <ShieldAlert className={clsx("w-5 h-5", currentView === 'reports' ? "text-red-400" : "group-hover:text-red-400 transition-colors")} />
          <span className="font-medium">Crisis Reports</span>
        </div>
        <div onClick={() => setCurrentView('map')} className={getLinkClasses('map')}>
          <Map className={clsx("w-5 h-5", currentView === 'map' ? "text-emerald-500" : "group-hover:text-emerald-400 transition-colors")} />
          <span className="font-medium">Volunteer Map</span>
        </div>
        <div onClick={() => setCurrentView('ai')} className={getLinkClasses('ai')}>
          <BrainCircuit className={clsx("w-5 h-5", currentView === 'ai' ? "text-emerald-500" : "group-hover:text-emerald-400 transition-colors")} />
          <span className="font-medium">AI Optimization</span>
        </div>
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
