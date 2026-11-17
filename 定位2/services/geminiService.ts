import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface LocationInsight {
  text: string;
  mapLinks: Array<{ title: string; uri: string }>;
}

export const getSafetyInsight = async (query: string, latitude?: number, longitude?: number): Promise<LocationInsight> => {
  try {
    const modelId = "gemini-2.5-flash"; // Required for Google Maps grounding
    
    // Construct a context-aware prompt
    const context = latitude && longitude 
      ? `The user is currently at coordinates ${latitude}, ${longitude}. ` 
      : '';
    
    const fullPrompt = `${context}User Query: ${query}. Provide a helpful, safety-focused response regarding this location or request. Be concise.`;

    const toolConfig: any = {
      tools: [{ googleMaps: {} }],
    };

    // If we have coordinates, pass them to the retrieval config
    if (latitude && longitude) {
      toolConfig.toolConfig = {
        retrievalConfig: {
          latLng: {
            latitude: latitude,
            longitude: longitude
          }
        }
      };
    }

    const response = await ai.models.generateContent({
      model: modelId,
      contents: fullPrompt,
      config: toolConfig
    });

    const text = response.text || "I couldn't generate a specific insight right now.";
    
    // Extract map links if available
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const mapLinks = chunks
      .filter((chunk: any) => chunk.web?.uri || chunk.maps?.uri) // Maps grounding usually returns chunks.maps
      .map((chunk: any) => {
         if (chunk.maps) {
             return { title: chunk.maps.title || 'View on Maps', uri: chunk.maps.uri };
         }
         return { title: chunk.web?.title || 'Source', uri: chunk.web?.uri };
      });

    return {
      text,
      mapLinks
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Sorry, I'm having trouble connecting to the safety assistant right now.",
      mapLinks: []
    };
  }
};