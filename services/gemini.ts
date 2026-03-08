
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeReview = async (text: string): Promise<PredictionResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze the following product review for authenticity. Determine if it's likely fake or genuine. 
    Review Text: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          isFake: { type: Type.BOOLEAN, description: "Whether the review is flagged as fraudulent." },
          confidence: { type: Type.NUMBER, description: "Confidence score from 0 to 1." },
          explanation: { type: Type.STRING, description: "Detailed reasoning for the classification." },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key terms influencing the decision." },
          sentiment: { type: Type.STRING, description: "Detected sentiment: positive, negative, or neutral." }
        },
        required: ["isFake", "confidence", "explanation", "keywords", "sentiment"]
      }
    }
  });

  const data = JSON.parse(response.text || '{}');
  return {
    isFake: !!data.isFake,
    confidence: data.confidence || 0,
    explanation: data.explanation || "No explanation provided.",
    keywords: data.keywords || [],
    sentiment: (data.sentiment as any) || 'neutral'
  };
};

export const chatWithAI = async (message: string, history: { role: string, content: string }[]) => {
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: 'You are an AI Assistant specializing in fraud detection and review analysis. Help users understand how fake reviews are identified and explain the technical aspects of NLP in trust systems.',
    },
  });

  // Sending history as parts isn't directly supported in simpler sendMessage, 
  // but for the sake of this implementation we'll send the prompt with context.
  const prompt = `Context of previous conversation: ${JSON.stringify(history)}. New question: ${message}`;
  const result = await chat.sendMessage({ message: prompt });
  return result.text;
};
