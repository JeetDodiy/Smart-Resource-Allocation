"use client";

import { useState } from 'react';
import { Search, Download, ShieldAlert } from 'lucide-react';
import { crisisReports } from '@/lib/mockData';
import { toast } from 'sonner';

export function CrisisReportsView() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredReports = crisisReports.filter(report => 
    report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    toast.success('Crisis Reports exported as PDF successfully.');
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'bg-red-500/20 text-red-400 border-red-500/50';
      case 'high': return 'bg-orange-500/20 text-orange-400 border-orange-500/50';
      case 'low': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      default: return 'bg-slate-500/20 text-slate-400 border-slate-500/50';
    }
  };

  const getStatusBadge = (status: string) => {
    if (status.toLowerCase() === 'resolved') return 'bg-green-500/20 text-green-400 border-green-500/50';
    return 'bg-amber-500/20 text-amber-400 border-amber-500/50';
  };

  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-6 h-6 text-red-400" />
          <h2 className="text-xl font-bold text-slate-100">Crisis Reports</h2>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search incidents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-slate-900 border border-slate-700 text-sm rounded-lg pl-9 pr-4 py-2 text-slate-200 focus:outline-none focus:border-emerald-500 transition-colors w-64"
            />
          </div>
          
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg border border-slate-600 transition-colors text-sm font-medium"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-700/50 text-xs uppercase tracking-wider text-slate-400">
              <th className="pb-3 font-semibold pl-2">Incident ID</th>
              <th className="pb-3 font-semibold">Type</th>
              <th className="pb-3 font-semibold">Location</th>
              <th className="pb-3 font-semibold">Severity</th>
              <th className="pb-3 font-semibold">Status</th>
              <th className="pb-3 font-semibold text-right pr-2">Timestamp</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {filteredReports.map((report) => (
              <tr key={report.id} className="border-b border-slate-800/50 hover:bg-[#111f38]/50 transition-colors">
                <td className="py-4 pl-2 font-medium text-slate-300">{report.id}</td>
                <td className="py-4 font-semibold text-slate-200">{report.type}</td>
                <td className="py-4 text-slate-400">{report.location}</td>
                <td className="py-4">
                  <span className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded border ${getSeverityBadge(report.severity)}`}>
                    {report.severity}
                  </span>
                </td>
                <td className="py-4">
                  <span className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded border ${getStatusBadge(report.status)}`}>
                    {report.status}
                  </span>
                </td>
                <td className="py-4 text-right pr-2 text-slate-500 font-medium">{report.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {filteredReports.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No incident reports found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
