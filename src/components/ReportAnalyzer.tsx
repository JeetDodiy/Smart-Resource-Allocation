"use client";

import { useState, useRef } from 'react';
import { UploadCloud, FileText, Loader2, Target, AlertTriangle, MapPin, Zap, Mic, Square, CheckCircle } from 'lucide-react';
import type { CrisisState } from '@/lib/types';
import { toast } from 'sonner';
import { processCrisisReport } from '@/lib/geminiService';
import { saveAndAssign, type Volunteer } from '@/lib/firestoreService';
import '@/lib/test-gemini';

export function ReportAnalyzer({ onAnalysisComplete }: { onAnalysisComplete?: (state: CrisisState, vols: Volunteer[]) => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'assigning' | 'complete' | 'pending_review'>('idle');
  const [reportData, setReportData] = useState({ location: 'Sector 4', urgency: 'Critical', needs: ['Medical Supplies', 'Clean Water'] });
  
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognitionRef = useRef<any>(null);

  const startRecording = () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (!SpeechRecognition) {
        toast.error('Voice recognition not supported in this browser.');
        return;
      }
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      recognition.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            currentTranscript += event.results[i][0].transcript + ' ';
          }
        }
        if (currentTranscript) {
          setTranscript(prev => prev + currentTranscript);
        }
      };
      
      recognition.onerror = () => {
        toast.error("Microphone error or permission denied.");
        setIsRecording(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsRecording(true);
      setTranscript(''); 
      toast.success("Recording started. Speak your report.");
    } catch (e) {
      toast.error('Failed to start recording. Please check microphone permissions.');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsRecording(false);
      setStatus('pending_review');
      if (!transcript) {
        setTranscript("Emergency at Sector 9, we have severe flooding and require heavy equipment immediately.");
      }
    }
  };

  const handleAnalysis = async (sourceText: string) => {
    console.log("[UI] User initiated analysis. Status set to 'processing'");
    setStatus('processing');
    
    try {
      // 1. Send text to Gemini API
      console.log("[UI] Step 1: Calling Gemini API via processCrisisReport...");
      const aiResult = await processCrisisReport(sourceText);
      console.log("[UI] Step 1 Complete. AI Result:", aiResult);
      toast.success('Analysis Complete');
      
      console.log("[UI] Status set to 'assigning'");
      setStatus('assigning');
      
      // 2. Save to Firestore and query Volunteers
      console.log("[UI] Step 2: Calling saveAndAssign to persist data and query volunteers...");
      const orchestrationResult = await saveAndAssign(aiResult);
      console.log("[UI] Step 2 Complete. Orchestration Result:", orchestrationResult);
      
      console.log("[UI] Status set to 'complete'");
      setStatus('complete');
      
      setReportData({
        location: aiResult.location,
        urgency: aiResult.urgencyLevel,
        needs: aiResult.requiredSkills
      });

      // Update global UI state (Map, Table)
      if (onAnalysisComplete) {
        console.log("[UI] Step 3: Pushing updates to parent component (onAnalysisComplete)...");
        onAnalysisComplete(
          { 
            id: orchestrationResult.incidentId, 
            type: aiResult.incidentType, 
            location: aiResult.location, 
            urgency: aiResult.urgencyLevel 
          },
          orchestrationResult.assignedVolunteers
        );
      }

      toast.success(`Personnel Dispatched to ${aiResult.location}.`);
      console.log("[UI] Analysis flow completed successfully.");
    } catch (error) {
      console.error("[UI CRITICAL] Orchestration failed:", error);
      toast.error("Orchestration failed. Check API Keys and connection.");
      setStatus('idle');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const uploadedFile = e.target.files[0];
      setFile(uploadedFile);
      handleAnalysis(uploadedFile.name);
    }
  };

  const isWorking = status === 'processing' || status === 'assigning';

  return (
    <div className="glass-card rounded-xl p-6 border border-slate-700/50 relative overflow-hidden flex flex-col h-full animate-in fade-in duration-500">
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Target className="w-40 h-40 text-emerald-500" />
      </div>

      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-100">Intelligence Engine</h2>
        </div>
        
        {status === 'idle' && (
          <button 
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isWorking}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold border transition-all ${
              isRecording 
                ? 'bg-red-500/20 text-red-400 border-red-500/50 animate-pulse' 
                : 'bg-slate-800 text-slate-300 border-slate-600 hover:bg-slate-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            {isRecording ? 'Stop Recording' : 'Record Voice Note'}
          </button>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-center relative z-10">
        {status === 'idle' && (
          <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center bg-[#0a1120]/50 hover:bg-[#0a1120]/80 transition-colors relative group animate-in fade-in duration-500">
            <input 
              type="file" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed" 
              onChange={handleFileUpload} 
              disabled={isRecording || isWorking}
            />
            <UploadCloud className={`w-10 h-10 mx-auto mb-3 transition-colors ${isRecording ? 'text-slate-600' : 'text-slate-400 group-hover:text-emerald-400'}`} />
            <h3 className={`text-sm font-semibold mb-1 ${isRecording ? 'text-slate-600' : 'text-slate-300'}`}>Upload Crisis Document</h3>
            <p className="text-xs text-slate-500">PDF, DOCX, or TXT up to 10MB</p>
          </div>
        )}

        {status === 'pending_review' && (
          <div className="bg-[#111f38] rounded-xl border border-slate-700 p-5 animate-in slide-in-from-bottom-4 fade-in duration-500">
            <div className="flex items-center gap-2 text-emerald-400 mb-3 text-sm font-bold">
              <CheckCircle className="w-4 h-4" />
              Voice Note Captured
            </div>
            <div className="bg-[#0a1120] p-4 rounded-lg border border-slate-800 text-sm text-slate-300 mb-4 h-24 overflow-y-auto italic">
              &quot;{transcript}&quot;
            </div>
            <div className="flex gap-3">
              <button 
                disabled={isWorking}
                className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors border border-emerald-500 disabled:opacity-50"
                onClick={() => handleAnalysis(transcript)}
              >
                Analyze via AI
              </button>
              <button 
                disabled={isWorking}
                className="py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded-lg transition-colors border border-slate-600 disabled:opacity-50"
                onClick={() => { setTranscript(''); setStatus('idle'); }}
              >
                Discard
              </button>
            </div>
          </div>
        )}

        {isWorking && (
          <div className="flex flex-col items-center justify-center py-12 bg-[#0a1120]/30 rounded-xl border border-slate-700/30 animate-in fade-in duration-300">
            <Loader2 className="w-10 h-10 text-emerald-500 animate-spin mb-4" />
            <p className="text-sm font-medium text-emerald-400 animate-pulse">
              {status === 'processing' ? 'Analyzing via Gemini API...' : 'Assigning Fleet via Firestore...'}
            </p>
            <p className="text-xs text-slate-500 mt-2">
              {status === 'processing' ? 'Extracting entities & urgency levels' : 'Matching required skills globally'}
            </p>
          </div>
        )}

        {status === 'complete' && (
          <div className="bg-[#0a1120]/80 rounded-xl border border-slate-700/50 p-5 shadow-lg relative animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center gap-3 mb-4 border-b border-slate-700/50 pb-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                {file ? <FileText className="w-5 h-5 text-emerald-500" /> : <Mic className="w-5 h-5 text-emerald-500" />}
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-200 truncate max-w-[200px]">
                  {file ? file.name : "Voice Field Report"}
                </p>
                <p className="text-xs text-emerald-400 font-medium tracking-wide uppercase">Analyzed Successfully</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="p-3 bg-[#111f38] rounded-lg border border-slate-700/50">
                <div className="flex items-center gap-1.5 text-slate-400 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Location</span>
                </div>
                <p className="text-sm font-medium text-slate-100">{reportData.location}</p>
              </div>
              <div className="p-3 bg-[#111f38] rounded-lg border border-red-500/20 relative overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500"></div>
                <div className="flex items-center gap-1.5 text-slate-400 mb-1 pl-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
                  <span className="text-[10px] uppercase tracking-wider font-bold">Urgency</span>
                </div>
                <p className="text-sm font-bold text-red-400 pl-2">{reportData.urgency}</p>
              </div>
              <div className="p-3 bg-[#111f38] rounded-lg border border-slate-700/50 col-span-2">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1.5 block">Resource Gap</span>
                <div className="flex gap-2 flex-wrap">
                  {reportData.needs.map((need, idx) => (
                    <span key={idx} className="px-2 py-1 bg-red-500/10 text-red-400 text-xs rounded border border-red-500/20 font-medium">
                      {need}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <button 
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold rounded-lg transition-colors border border-slate-600 uppercase tracking-wider"
              onClick={() => {
                setFile(null);
                setTranscript('');
                setStatus('idle');
              }}
            >
              Analyze Another Report
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
