import { GoogleGenAI } from "@google/genai";
import { OperatingSystem } from '../types';

export const generateScriptFromPrompt = async (
  prompt: string,
  os: OperatingSystem,
  apiKey: string | null
): Promise<string> => {
  if (!apiKey) {
    // Return a mock response if API key is not available
    console.warn("API_KEY not provided. Returning mock command.");
    return `echo "This is a mock command for '${prompt}' on ${os} (API key not provided)"`;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User request: "${prompt}"`,
      config: {
        systemInstruction: `You are an expert system administrator. Convert the following natural language user request into a concise, single-line shell script for a ${os} system. Only return the raw script itself, with no explanation, markdown, or code block formatting.`,
        thinkingConfig: { thinkingBudget: 0 } // For low latency
      }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Error generating script from Gemini:", error);
    return `echo "Error: Could not generate script. Please check your connection or API key."`;
  }
};
