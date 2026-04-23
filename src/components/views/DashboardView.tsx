import { ReportAnalyzer } from "@/components/ReportAnalyzer";
import { MapVisualization } from "@/components/MapVisualization";
import { VolunteerTable } from "@/components/VolunteerTable";
import { CrisisState } from "@/lib/types";
import { Volunteer } from "@/lib/firestoreService";

interface DashboardViewProps {
  activeCrisis: CrisisState;
  setActiveCrisis: (state: CrisisState) => void;
  volunteers: Volunteer[];
  setVolunteers: (vols: Volunteer[]) => void;
}

export function DashboardView({ activeCrisis, setActiveCrisis, volunteers, setVolunteers }: DashboardViewProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-in fade-in duration-500">
      <div className="lg:col-span-7 h-full min-h-[400px]">
        <ReportAnalyzer onAnalysisComplete={(crisis, vols) => { setActiveCrisis(crisis); setVolunteers(vols); }} />
      </div>

      <div className="lg:col-span-5 h-full min-h-[400px]">
        <MapVisualization activeCrisis={activeCrisis} onZoneSelect={setActiveCrisis} />
      </div>
      
      <div className="lg:col-span-12 mt-2">
        <VolunteerTable activeCrisis={activeCrisis} externalVolunteers={volunteers} />
      </div>
    </div>
  );
}
