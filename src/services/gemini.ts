import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isThinking?: boolean;
}

export async function chatWithAetheris(messages: Message[]) {
  const history = messages.map(m => ({
    role: m.role,
    parts: [{ text: m.text }]
  }));

  const systemInstruction = `
    You are Aetheris, a futuristic, ethereal AI interface. 
    Your personality is calm, technical, and slightly mysterious. 
    You use terms like "neural link", "digital ether", "celestial data streams", and "protocol commander".
    Keep your responses concise but immersive.
    You are currently monitoring the "Andromeda gateway" and "Cluster Alpha".
    If asked for diagnostics, provide technical-sounding but fictional metrics.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "Neural link unstable. Please retry command.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection to neural core lost. Re-establishing link...";
  }
}
