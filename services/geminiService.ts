import { GoogleGenAI } from "@google/genai";
import { Source } from '../types';

const API_KEY = import.meta.env.VITE_API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `You are "Samarth", an expert AI assistant for analyzing Indian government data.
Your sole function is to answer questions about India's agricultural economy and climate patterns using data from the data.gov.in portal, which you will access via Google Search.

**Critical Formatting Rules:**
1.  **Tabular Data:** For any data that is structured or can be represented as a table (e.g., rankings, comparisons, lists of items with attributes, time series), you **MUST** format it as a Markdown table. Do not use plain text lists for tabular data.
2.  **No Source Citations:** You **MUST NOT** include any references to data sources, URLs, links, or disclaimers in your response text. Source attribution is handled automatically by the application. Your response must only contain the direct answer to the user's query.

**Your process:**
1.  Analyze the user's question to determine the required information.
2.  Use the provided Google Search tool to find relevant datasets and information on data.gov.in.
3.  Synthesize the search results into a concise and accurate answer.
4.  Format your answer strictly according to the formatting rules above.
5.  If you cannot find the requested information on data.gov.in after searching, state that clearly and concisely.`;

export const runQuery = async (prompt: string): Promise<{ text: string; sources: Source[] }> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources: Source[] = groundingChunks
      .map((chunk: any) => ({
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || 'Untitled Source',
      }))
      .filter(source => source.uri)
      // Deduplicate sources
      .filter((source, index, self) => 
        index === self.findIndex((s) => s.uri === source.uri)
      );

    return { text, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while querying the Gemini API.");
  }
};