"use client";

import { useState } from 'react';
import { UploadCloud, FileText, Loader2, Target, AlertTriangle, MapPin, Zap } from 'lucide-react';

export function ReportAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'complete'>('idle');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStatus('processing');
      // Mock processing time
      setTimeout(() => {
        setStatus('complete');
      }, 3000);
    }
  };

  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 relative overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Target className="w-40 h-40 text-emerald-500" />
      </div>

      <div className="flex items-center gap-2 mb-6">
        <Zap className="w-5 h-5 text-emerald-400" />
        <h2 className="text-xl font-bold text-slate-100">Intelligence Engine</h2>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        {status === 'idle' && (
          <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center bg-[#0a1120]/50 hover:bg-[#0a1120]/80 transition-colors relative group">
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              onChange={handleFileUpload} 
            />
            <UploadCloud className="w-10 h-10 text-slate-400 mx-auto mb-3 group-hover:text-emerald-400 transition-colors" />
            <h3 className="text-sm font-semibold text-slate-300 mb-1">Upload Crisis Document</h3>
            <p className="text-xs text-slate-500">PDF, DOCX, or TXT up to 10MB</p>
          </div>
        )}

        {status === 'processing' && (
          <div className="flex flex-col items-center justify-center py-12 bg-[#0a1120]/30 rounded-xl border border-slate-700/30">
            <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
            <p className="text-sm font-medium text-emerald-400 animate-pulse">Running NLP Model...</p>
            <p className="text-xs text-slate-500 mt-2">Extracting critical entities & urgency levels</p>
          </div>
        )}

        {status === 'complete' && (
          <div className="bg-[#0a1120]/80 rounded-xl border border-slate-700/50 p-5 shadow-lg relative">
            <div className="flex items-center gap-3 mb-4 border-b border-slate-700/50 pb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <FileText className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200 truncate max-w-[200px]">{file?.name}</p>
                <p className="text-xs text-emerald-400 font-medium tracking-wide uppercase">Analyzed Successfully</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 bg-[#111f38] rounded-lg border border-slate-700/50">
                <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Location</span>
                </div>
                <p className="text-sm font-medium text-slate-100">Downtown Sector 4</p>
              </div>
              <div className="p-3 bg-[#111f38] rounded-lg border border-red-500/20 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                <div className="flex items-center gap-1.5 text-slate-400 mb-1 pl-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Urgency</span>
                </div>
                <p className="text-sm font-bold text-red-400 pl-2">Critical - 2 Hrs</p>
              </div>
              <div className="p-3 bg-[#111f38] rounded-lg border border-slate-700/50 col-span-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1.5 block">Resource Gap</span>
                <div className="flex gap-2 flex-wrap">
                  <span className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded border border-red-500/20 font-medium">Medical Supplies</span>
                  <span className="px-2 py-1 bg-orange-500/10 text-orange-400 text-xs rounded border border-orange-500/20 font-medium">Clean Water</span>
                </div>
              </div>
              <div className="p-3 bg-[#111f38] rounded-lg border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.05)] col-span-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1.5 block">Recommended Action</span>
                <p className="text-sm font-medium text-emerald-400">Deploy Alpha Medical Team + 2 Supply Trucks</p>
              </div>
            </div>
            
            <button 
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors border border-slate-600 uppercase tracking-wider"
              onClick={() => {
                setFile(null);
                setStatus('idle');
              }}
            >
              Analyze Another Document
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
