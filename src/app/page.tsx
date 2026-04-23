"use client";

import { useState } from 'react';
import { twMerge } from 'tailwind-merge';
import { Sidebar, ViewType } from '@/components/Sidebar';
import { DashboardView } from '@/components/views/DashboardView';
import { CrisisReportsView } from '@/components/views/CrisisReportsView';
import { VolunteerMapView } from '@/components/views/VolunteerMapView';
import { AIOptimizationView } from '@/components/views/AIOptimizationView';
import { CrisisState } from '@/lib/types';
import { LiveEventLog } from '@/components/LiveEventLog';
import { Volunteer } from '@/lib/firestoreService';

export default function AppRouter() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [activeCrisis, setActiveCrisis] = useState<CrisisState>({
    id: 'default',
    type: 'Trauma Care',
    location: 'Sector 4',
    urgency: 'Critical',
  });
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gradient-to-br from-[#060b13] to-[#0a1120]">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className={twMerge(
        "flex-1 h-full overflow-y-auto w-full relative",
        currentView === 'map' ? "p-0" : "p-4 md:p-8 lg:px-12"
      )}>
        {/* Dynamic SPA Routing Block */}
        {currentView === 'dashboard' && <DashboardView activeCrisis={activeCrisis} setActiveCrisis={setActiveCrisis} volunteers={volunteers} setVolunteers={setVolunteers} />}
        {currentView === 'reports' && <CrisisReportsView />}
        {currentView === 'map' && <VolunteerMapView />}
        {currentView === 'ai' && <AIOptimizationView />}
      </main>

      <LiveEventLog />
    </div>
  );
}
