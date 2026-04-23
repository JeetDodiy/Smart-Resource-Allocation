"use client";

import { useState, useEffect } from 'react';
import { Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '@/lib/firebase';
import { collection, onSnapshot, query, orderBy, limit } from 'firebase/firestore';

type LogEvent = {
  id: string | number;
  time: string;
  text: string;
};

const initialEvents: LogEvent[] = [
  { id: 1, time: 'System', text: 'Real-time Live Sync Initialized...' }
];

export function LiveEventLog() {
  const [events, setEvents] = useState<LogEvent[]>(initialEvents);

  useEffect(() => {
    // Listen to the incidents collection for new documents
    const incidentsRef = collection(db, 'incidents');
    const q = query(incidentsRef, orderBy('timestamp', 'desc'), limit(10));
    
    let isInitialLoad = true;

    const unsubscribe = onSnapshot(q, (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added') {
          const data = change.doc.data();
          const date = data.timestamp ? new Date(data.timestamp) : new Date();
          const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          
          // Generate an event message based on the incident data
          const urgencyPrefix = data.urgencyLevel === 'Critical' ? '🚨 CRITICAL:' : (data.urgencyLevel === 'High' ? '⚠️ HIGH:' : 'ℹ️ INFO:');
          const message = `${urgencyPrefix} ${data.incidentType} reported in ${data.location}`;
          
          const newEvent: LogEvent = {
            id: change.doc.id,
            time: timeString,
            text: message
          };

          if (isInitialLoad) {
            // For initial load, just set them up (could sort them, but let's just append)
            setEvents(prev => {
              // Avoid duplicates if already in list
              if (prev.some(e => e.id === newEvent.id)) return prev;
              const newList = [newEvent, ...prev].slice(0, 5);
              return newList;
            });
          } else {
            // New event arrived live!
            setEvents(prev => {
              if (prev.some(e => e.id === newEvent.id)) return prev;
              return [newEvent, ...prev].slice(0, 5);
            });
          }
        }
      });
      isInitialLoad = false;
    }, (error) => {
      console.error("[CRITICAL] LiveEventLog sync failed:", error);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-[#0a1120]/90 backdrop-blur-md border border-slate-700/50 rounded-xl shadow-2xl z-50 overflow-hidden">
      <div className="bg-[#111f38] px-4 py-2 border-b border-slate-700/50 flex items-center gap-2">
        <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Live System Log</h3>
      </div>
      <div className="p-3">
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {events.map((event) => (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-start gap-3"
              >
                <div className="text-[10px] text-emerald-500 font-bold whitespace-nowrap mt-0.5">{event.time}</div>
                <div className="text-xs text-slate-300 leading-tight">{event.text}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
