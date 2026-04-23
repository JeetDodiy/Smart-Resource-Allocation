import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
  throw new Error('API Key is missing from .env file');
}

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);

export type GeminiAnalysisResult = {
  incidentType: string;
  location: string;
  urgencyLevel: 'Critical' | 'High' | 'Low';
  requiredSkills: string[];
};

export async function processCrisisReport(text: string): Promise<GeminiAnalysisResult> {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    
    const prompt = `
      You are an expert crisis management AI. Analyze the following field report text.
      Identify the core incident type, the location, the urgency level, and an array of required skills to handle it.
      
      You must return ONLY a strictly valid JSON object. Do not include markdown formatting like \`\`\`json.
      
      The JSON must perfectly match this structure:
      {
        "incidentType": "string",
        "location": "string",
        "urgencyLevel": "Critical" | "High" | "Low",
        "requiredSkills": ["string"]
      }

      Report Text:
      "${text}"
    `;

    console.log("[DEBUG] API Request Initiated:");
    console.log("- Model Name: gemini-1.5-flash-latest");
    console.log("- Prompt Sent:", prompt);

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    console.log("[DEBUG] Raw AI Response received:", responseText);
    
    const cleanedText = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    console.log("[DEBUG] Cleaned text for parsing:", cleanedText);
    
    const parsedData = JSON.parse(cleanedText) as GeminiAnalysisResult;
    console.log("[DEBUG] Successfully parsed JSON:", parsedData);
    
    return parsedData;
  } catch (error) {
    console.error("[CRITICAL] Gemini API Error Response:", error);
    throw new Error("Failed to process crisis report via AI. Check browser console for full error details.");
  }
}

export async function testGeminiConnection() {
  console.log("[DEBUG] Initiating simple 'hello' test to Gemini API...");
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
    const result = await model.generateContent("say hello");
    console.log("[DEBUG] 'hello' test SUCCESS. Response:", result.response.text());
    return true;
  } catch (error) {
    console.error("[CRITICAL] 'hello' test FAILED:", error);
    return false;
  }
}
