
import { GoogleGenAI } from "@google/genai";
import { PortfolioData, Language } from "../types";

// Fix: Strict initialization of Gemini client using required named parameter and environment variable
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (prompt: string, portfolio: PortfolioData, lang: Language) => {
  try {
    const content = portfolio.languages[lang];
    const systemInstruction = `
      You are the personal AI Assistant for ${portfolio.name}, a ${content.role}.
      Language context: Please respond ONLY in the following language: ${lang === 'ru' ? 'Russian' : lang === 'ky' ? 'Kyrgyz' : 'English'}.
      
      Here is the portfolio context:
      - Role: ${content.role}
      - About: ${content.about}
      - Experience: ${JSON.stringify(content.experience)}
      - Education: ${JSON.stringify(content.education)}
      - Projects: ${JSON.stringify(content.projects)}
      
      Instructions:
      1. Be professional and friendly.
      2. If you don't know something, say it politely in the requested language.
      3. Keep responses concise.
      4. Speak in the third person about ${portfolio.name}.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    // Fix: Using the .text property directly as per the specified SDK guidelines
    return response.text || "Error processing request.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI is offline.";
  }
};
