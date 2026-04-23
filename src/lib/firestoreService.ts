import { db } from './firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { GeminiAnalysisResult } from './geminiService';

export type Volunteer = {
  id: string;
  name: string;
  role: string;
  status: 'Available' | 'On-Mission' | 'Resting';
  skills: string[];
};

export type AssignedIncident = GeminiAnalysisResult & {
  id: string;
  timestamp: string;
};

export async function saveIncident(data: GeminiAnalysisResult) {
  console.log("[DEBUG] Phase 2 - saveIncident initiated. Data:", data);
  try {
    const docRef = await addDoc(collection(db, 'incidents'), {
      ...data,
      timestamp: new Date().toISOString()
    });
    console.log("[DEBUG] Phase 2 - Incident successfully saved to Firestore. Document ID:", docRef.id);
    return docRef;
  } catch (error) {
    console.error("[CRITICAL] Phase 2 - Failed to save incident to Firestore:", error);
    throw error;
  }
}

export async function saveAndAssign(incidentData: GeminiAnalysisResult) {
  console.log("[DEBUG] saveAndAssign flow started.");
  try {
    // 1. Save incident to Firestore using saveIncident
    const incidentRef = await saveIncident(incidentData);
    
    // 2. Query available volunteers
    console.log("[DEBUG] Querying available volunteers from Firestore...");
    const volunteersRef = collection(db, 'volunteers');
    const q = query(volunteersRef, where('status', '==', 'Available'));
    const snapshot = await getDocs(q);
    
    let volunteers: Volunteer[] = [];
    snapshot.forEach(doc => {
      volunteers.push({ id: doc.id, ...doc.data() } as Volunteer);
    });
    console.log(`[DEBUG] Found ${volunteers.length} available volunteers in Firestore.`);

    // 3. Fallback mock data if Firestore is freshly initialized without data
    if (volunteers.length === 0) {
      console.warn("No volunteers found in Firestore. Using fallback data for demo.");
      volunteers = [
        { id: 'v1', name: 'Dr. Sarah Jenkins', role: 'Trauma Care', status: 'Available', skills: ['Field Medic', 'Trauma Care', 'Triage'] },
        { id: 'v2', name: 'Marcus Johnson', role: 'Field Medic', status: 'Available', skills: ['First Aid', 'Field Medic'] },
        { id: 'v3', name: 'Elena Rodriguez', role: 'Search & Rescue', status: 'Available', skills: ['Rescue', 'Heavy Equip'] },
        { id: 'v4', name: 'David Chen', role: 'Logistics', status: 'Available', skills: ['Transport', 'Supply Comm'] }
      ];
    }

    // 4. Sort volunteers by required skills matching
    const scoredVolunteers = volunteers.map(vol => {
      const matchCount = vol.skills.filter(skill => incidentData.requiredSkills.includes(skill)).length;
      const matchScore = incidentData.requiredSkills.length > 0 
        ? Math.round((matchCount / incidentData.requiredSkills.length) * 100) 
        : 0;
      return { ...vol, matchScore };
    });

    const sortedVolunteers = scoredVolunteers.sort((a, b) => b.matchScore - a.matchScore);
    console.log("[DEBUG] Volunteer sorting and matching complete.");

    return {
      incidentId: incidentRef.id,
      assignedVolunteers: sortedVolunteers
    };
  } catch (error) {
    console.error("Firestore Error:", error);
    throw new Error("Failed to save and assign resources.");
  }
}
