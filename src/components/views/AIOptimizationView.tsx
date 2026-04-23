"use client";

import { useState } from 'react';
import { BrainCircuit, TrendingDown, Target, Zap, Clock, Users, X, BarChart2 } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { performanceData, resourceEfficiency, aiResponseData, volunteerUtilization } from '@/lib/mockData';

export function AIOptimizationView() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 h-full animate-in fade-in duration-500 relative">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-6 h-6 text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-100">AI Optimization & Impact</h2>
        </div>
        
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-lg transition-colors border border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.2)]"
        >
          <BarChart2 className="w-4 h-4" />
          View AI Metrics
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-xl border border-slate-700/50 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-slate-400 mb-2 text-sm font-semibold uppercase tracking-wider">
            <Zap className="w-4 h-4 text-emerald-500" /> Impact Metric
          </div>
          <div className="text-3xl font-bold text-emerald-400">60% Faster</div>
          <p className="text-xs text-slate-500 mt-1">Average Response Time Reduction</p>
        </div>
        
        <div className="glass-card p-5 rounded-xl border border-slate-700/50 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-slate-400 mb-2 text-sm font-semibold uppercase tracking-wider">
            <Target className="w-4 h-4 text-blue-500" /> Active Missions
          </div>
          <div className="text-3xl font-bold text-slate-100">12</div>
          <p className="text-xs text-slate-500 mt-1">Currently orchestrated globally</p>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-700/50 flex flex-col justify-center">
          <div className="flex items-center gap-2 text-slate-400 mb-2 text-sm font-semibold uppercase tracking-wider">
            <Users className="w-4 h-4 text-indigo-500" /> Total Volunteers
          </div>
          <div className="text-3xl font-bold text-slate-100">1,402</div>
          <p className="text-xs text-slate-500 mt-1">Available in active sectors</p>
        </div>

        <div className="glass-card p-5 rounded-xl border border-slate-700/50 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 opacity-10">
            <Clock className="w-20 h-20 text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 text-slate-400 mb-2 text-sm font-semibold uppercase tracking-wider z-10">
            <TrendingDown className="w-4 h-4 text-emerald-500" /> Avg Response
          </div>
          <div className="text-3xl font-bold text-slate-100 z-10">14<span className="text-lg text-slate-400">m</span></div>
          <p className="text-xs text-slate-500 mt-1 z-10">Down from 55m manual average</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[350px]">
        <div className="glass-card p-6 rounded-xl border border-slate-700/50 flex flex-col">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-6">Response Time: Manual vs AI (Minutes)</h3>
          <div className="flex-1 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '14px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="manual" name="Manual Triage" stroke="#ef4444" strokeWidth={3} dot={{ r: 4, fill: '#ef4444' }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="ai" name="AI Orchestrator" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl border border-slate-700/50 flex flex-col">
          <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-6">Resource Allocation Efficiency (%)</h3>
          <div className="flex-1 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={resourceEfficiency} margin={{ top: 5, right: 20, left: -20, bottom: 5 }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} width={80} />
                <Tooltip 
                  cursor={{ fill: '#1e293b', opacity: 0.4 }}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }}
                />
                <Bar dataKey="efficiency" name="Efficiency Score" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Analytics Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060b13]/80 backdrop-blur-sm animate-in fade-in duration-300 p-4">
          <div className="bg-[#0a1120] border border-slate-700 w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <BrainCircuit className="w-5 h-5 text-emerald-400" />
                <h3 className="font-bold text-lg text-slate-100">Advanced AI Efficiency Analytics</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px]">
              <div className="glass-card p-4 rounded-xl border border-slate-800 flex flex-col bg-[#111f38]/50">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Response Time: Manual (hrs) vs AI (mins)</h4>
                <div className="flex-1 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={aiResponseData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <Tooltip cursor={{ fill: '#1e293b', opacity: 0.4 }} contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                      <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                      <Bar dataKey="manual" name="Manual Response (hours)" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={30} />
                      <Bar dataKey="ai" name="AI-Orchestrated (minutes)" fill="#10b981" radius={[4, 4, 0, 0]} barSize={30} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass-card p-4 rounded-xl border border-slate-800 flex flex-col bg-[#111f38]/50">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Volunteer Utilization Rate (Last 24h)</h4>
                <div className="flex-1 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={volunteerUtilization} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="time" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="rate" name="Utilization %" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
