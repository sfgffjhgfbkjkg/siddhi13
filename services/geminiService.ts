
import { GoogleGenAI, Type } from "@google/genai";
import type { Intensity, ConversionResult } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    emojiText: {
      type: Type.STRING,
      description: "The converted text with emojis, based on the requested intensity."
    },
    tone: {
      type: Type.STRING,
      description: "The primary tone of the text (e.g., Joyful, Sarcastic, Formal, Sad, Angry, Neutral)."
    },
    keyEmojis: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "An array of 3-5 key emojis that summarize the text's theme."
    }
  },
  required: ['emojiText', 'tone', 'keyEmojis']
};

export const convertTextToEmoji = async (text: string, intensity: Intensity): Promise<ConversionResult> => {
  const model = 'gemini-2.5-flash';
  
  const systemInstruction = `You are an expert NLP model that converts text into an expressive, emoji-rich format. 
You also analyze the sentiment and tone of the original text. Your output must be a valid JSON object matching the provided schema.
- 'Subtle' intensity should add a few emojis at the end of sentences.
- 'Expressive' intensity should replace some keywords and add emojis.
- 'Extreme' intensity should aggressively replace words with emojis, creating a rebus-like message.`;

  const prompt = `Convert the following text with an intensity level of '${intensity}':\n\n"${text}"`;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8,
      },
    });

    const jsonString = response.text;
    const parsedResult = JSON.parse(jsonString);

    return {
        ...parsedResult,
        originalText: text
    };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate content from Gemini API.");
  }
};
