import { testGeminiConnection } from './geminiService';

console.log("--- PHASE 1 TEST ---");
testGeminiConnection().then(success => {
  console.log("Phase 1 Backend Service Test:", success ? "PASSED" : "FAILED");
});
