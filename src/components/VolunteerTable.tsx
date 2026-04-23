"use client";

import { useState } from 'react';
import { Users, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { CrisisState } from '@/lib/types';
import { Volunteer } from '@/lib/firestoreService';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const initialVolunteers = [
  { id: 1, name: "Sarah Jenkins", role: "Medical Specialist", skills: ["Trauma Care", "Triage"], status: "Available" },
  { id: 2, name: "David Chen", role: "Logistics Expert", skills: ["Transport", "Supply Comm"], status: "On-Mission" },
  { id: 3, name: "Elena Rodriguez", role: "Search & Rescue", skills: ["Urban SAR", "Heavy Equip"], status: "Available" },
  { id: 4, name: "Marcus Johnson", role: "Field Medic", skills: ["First Aid", "Evacuation"], status: "Available" },
  { id: 5, name: "Ahmed Rahman", role: "Supply Coordinator", skills: ["Supply Comm", "Logistics"], status: "Available" },
];

export function VolunteerTable({ activeCrisis, externalVolunteers }: { activeCrisis?: CrisisState, externalVolunteers?: Volunteer[] }) {
  const [volunteers, setVolunteers] = useState(initialVolunteers);
  
  const currentCrisis = activeCrisis || { id: 'sector-4', type: 'Trauma Care', location: 'Sector 4', urgency: 'Critical' };

  const calculateMatchScore = (skills: string[], crisisType: string, volId: number) => {
    const crisis = crisisType.toLowerCase();
    const vSkills = skills.map(s => s.toLowerCase());

    const modifier = (volId * 3) % 5;

    if (vSkills.includes(crisis)) {
      return 95 + modifier; 
    }

    const relatedMap: Record<string, string[]> = {
      'trauma care': ['first aid', 'triage', 'evacuation'],
      'supply comm': ['transport', 'logistics', 'heavy equip'],
      'search & rescue': ['urban sar', 'evacuation', 'first aid'],
    };

    const related = relatedMap[crisis] || [];
    const hasRelated = vSkills.some(skill => related.includes(skill));

    if (hasRelated) {
      return 75 + modifier * 2; 
    }

    return 30 + modifier * 3; 
  };

  const handleAssign = (vol: { id: number; name: string; role: string; skills: string[]; status: string; match?: string }) => {
    setVolunteers(volunteers.map(v => 
      v.id === vol.id ? { ...v, status: 'On-Mission' } : v
    ));
    toast.success(`Personnel ${vol.name} dispatched to ${currentCrisis.location}`);
  };

  // Dynamically sort volunteers based on activeCrisis match score or use external Firestore data
  const sortedVolunteers = externalVolunteers && externalVolunteers.length > 0
    ? externalVolunteers.map(vol => ({
        id: parseInt(vol.id.replace(/\D/g, '')) || Math.floor(Math.random() * 1000),
        name: vol.name,
        role: vol.role,
        skills: vol.skills,
        status: vol.status,
        matchScore: (vol as any).matchScore || 90
      }))
    : [...volunteers].sort((a, b) => {
        const scoreA = calculateMatchScore(a.skills, currentCrisis.type, a.id);
        const scoreB = calculateMatchScore(b.skills, currentCrisis.type, b.id);
        return scoreB - scoreA;
      }).map(vol => ({
        ...vol,
        matchScore: calculateMatchScore(vol.skills, currentCrisis.type, vol.id)
      }));

  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 relative z-10 gap-4">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-100">Volunteer Fleet Matching</h2>
        </div>
        
        <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-700/50 p-1.5 rounded-lg">
          <div className="flex items-center gap-1.5 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5 text-orange-400" />
            Active Crisis:
          </div>
          <div className="bg-slate-800 text-emerald-400 font-bold tracking-wide text-sm rounded border border-emerald-500/30 px-3 py-1 shadow-inner">
            {currentCrisis.type} ({currentCrisis.location})
          </div>
        </div>
      </div>

      <div className="overflow-x-auto relative z-10 pb-2">
        <table className="w-full text-left border-collapse min-w-[600px] table-fixed">
          <thead>
            <tr className="border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-400">
              <th className="text-left pb-3 font-semibold pl-2 w-[30%]">Personnel</th>
              <th className="text-left pb-3 font-semibold w-[35%]">Key Skills</th>
              <th className="text-left pb-3 font-semibold w-[15%]">Status</th>
              <th className="text-right pb-3 font-semibold pr-2 w-[20%]">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <AnimatePresence mode="popLayout">
              {sortedVolunteers.map((vol, index) => {
                const score = vol.matchScore || calculateMatchScore(vol.skills, currentCrisis.type, vol.id);
                const scoreColor = score >= 90 ? 'text-emerald-300 bg-emerald-950 border-emerald-400/20' : 
                                  score >= 70 ? 'text-amber-300 bg-amber-950 border-amber-400/20' : 
                                  'text-slate-300 bg-slate-800 border-slate-600';

                return (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    key={vol.id} 
                    className="border-b border-slate-800/50 hover:bg-[#111f38]/50 transition-colors group"
                  >
                    <td className="py-3.5 pl-2 truncate">
                      <p className="font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors truncate">{vol.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{vol.role}</p>
                    </td>
                    <td className="py-3.5">
                      <div className="flex gap-1.5 flex-wrap">
                        {vol.skills.map((skill, idx) => (
                          <span key={idx} className="px-2 py-0.5 bg-slate-800/80 text-slate-300 text-[10px] rounded border border-slate-700 uppercase tracking-wide font-medium whitespace-nowrap">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3.5">
                      {vol.status === 'Available' ? (
                        <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                          <CheckCircle className="w-4 h-4" /> Available
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 text-orange-400 text-xs font-semibold">
                          <Clock className="w-4 h-4" /> On-Mission
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 text-right pr-2">
                      <button 
                        disabled={vol.status !== 'Available'}
                        onClick={() => handleAssign(vol)}
                        className={`text-xs px-3 py-1.5 rounded-md font-semibold transition-all flex items-center justify-center gap-1.5 ml-auto whitespace-nowrap ${
                          vol.status === 'Available' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white shadow-[0_0_10px_rgba(16,185,129,0.1)] hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] cursor-pointer' 
                          : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-70'
                        }`}
                      >
                        {vol.status === 'Available' ? (
                          <>
                            Auto-Assign 
                            <span className={`ml-1 px-1.5 py-0.5 rounded text-[9px] border tracking-wider ${scoreColor}`}>
                              {score}% Match
                            </span>
                          </>
                        ) : (
                          'Assigned'
                        )}
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
