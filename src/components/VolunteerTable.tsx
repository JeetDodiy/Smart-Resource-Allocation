import { Users, CheckCircle, Clock } from 'lucide-react';

const volunteers = [
  { id: 1, name: "Sarah Jenkins", role: "Medical Specialist", skills: ["Trauma Care", "Triage"], status: "Available", match: "98%" },
  { id: 2, name: "David Chen", role: "Logistics Expert", skills: ["Transport", "Supply Comm"], status: "On-Mission", match: "45%" },
  { id: 3, name: "Elena Rodriguez", role: "Search & Rescue", skills: ["Urban SAR", "Heavy Equip"], status: "Available", match: "92%" },
  { id: 4, name: "Marcus Johnson", role: "Field Medic", skills: ["First Aid", "Evacuation"], status: "Available", match: "88%" },
];

export function VolunteerTable() {
  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-100">Volunteer Fleet Matching</h2>
        </div>
        <button className="text-xs px-3 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 rounded-md transition-colors font-medium">
          View All Personnel
        </button>
      </div>

      <div className="overflow-x-auto relative z-10 pb-2">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-400">
              <th className="pb-3 font-semibold pl-2">Personnel</th>
              <th className="pb-3 font-semibold">Key Skills</th>
              <th className="pb-3 font-semibold">Status</th>
              <th className="pb-3 font-semibold text-right pr-2">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {volunteers.map((vol) => (
              <tr key={vol.id} className="border-b border-slate-800/50 hover:bg-[#111f38]/50 transition-colors group">
                <td className="py-3.5 pl-2">
                  <p className="font-semibold text-slate-200 group-hover:text-emerald-300 transition-colors">{vol.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{vol.role}</p>
                </td>
                <td className="py-3.5">
                  <div className="flex gap-1.5 flex-wrap">
                    {vol.skills.map((skill, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-slate-800/80 text-slate-300 text-[10px] rounded border border-slate-700 uppercase tracking-wide font-medium">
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
                    className={`text-xs px-3 py-1.5 rounded-md font-semibold transition-all flex items-center justify-center gap-1.5 ml-auto ${
                      vol.status === 'Available' 
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500 hover:text-white shadow-[0_0_10px_rgba(16,185,129,0.1)] hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                      : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-70'
                    }`}
                  >
                    {vol.status === 'Available' ? (
                      <>
                        Auto-Assign 
                        <span className="ml-1 px-1.5 py-0.5 bg-emerald-950 text-emerald-300 rounded text-[9px] border border-emerald-400/20 tracking-wider">
                          {vol.match} Match
                        </span>
                      </>
                    ) : (
                      'Unavailable'
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
