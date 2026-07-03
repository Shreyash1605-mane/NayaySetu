import { GoogleGenAI } from '@google/genai';
import { TourLocation } from '../types';

// Optional Gemini integration. When an API key is configured the guide can
// generate a fresh, richer narration on demand; otherwise it gracefully falls
// back to the hand-written script bundled with each location.

const API_KEY: string | undefined =
  typeof process !== 'undefined' ? process.env.API_KEY : undefined;

export function isAiConfigured(): boolean {
  return Boolean(API_KEY);
}

let client: GoogleGenAI | null = null;

function getClient(): GoogleGenAI | null {
  if (!API_KEY) return null;
  if (!client) client = new GoogleGenAI({ apiKey: API_KEY });
  return client;
}

export interface NarrationResult {
  text: string;
  source: 'ai' | 'builtin';
}

/**
 * Produce a spoken-word tour narration for a location. Uses Gemini when
 * available, and always falls back to the built-in script on any failure so the
 * audio guide never breaks.
 */
export async function generateNarration(
  location: TourLocation,
): Promise<NarrationResult> {
  const ai = getClient();
  if (!ai) {
    return { text: location.narration, source: 'builtin' };
  }

  const prompt = `You are "Shravya", a warm, knowledgeable AI tour guide speaking aloud to a visitor who is physically standing at ${location.name} in ${location.city}, ${location.region}, India.
Give a vivid, friendly spoken narration of about 140-180 words in the second person ("you are standing before...").
Open with a short greeting that includes "namaste" and your name Shravya.
Weave in real history and at least one sensory detail. Do not use markdown, headings, bullet points, or emojis — this text will be read aloud by a text-to-speech engine, so return plain flowing prose only.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const text = response.text?.trim();
    if (text) return { text, source: 'ai' };
    return { text: location.narration, source: 'builtin' };
  } catch {
    return { text: location.narration, source: 'builtin' };
  }
}
