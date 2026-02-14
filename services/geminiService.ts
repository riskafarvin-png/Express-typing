
import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

export const translateText = async (text: string, targetLanguage: Language): Promise<string> => {
  if (!text.trim()) return "";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const systemInstruction = `
    You are a professional translator for "ExpressTyping". 
    Your task is to translate the provided text between English and Tamil.
    If the text is English, translate it to Tamil. 
    If the text is Tamil, translate it to English.
    Return ONLY the translated text without any extra notes or explanations.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Translate this to ${targetLanguage}: ${text}`,
      config: {
        systemInstruction,
        temperature: 0.3,
      },
    });

    return response.text?.trim() || "Translation unavailable at the moment.";
  } catch (error) {
    console.error("Translation Error:", error);
    return "Error: Could not complete translation.";
  }
};
