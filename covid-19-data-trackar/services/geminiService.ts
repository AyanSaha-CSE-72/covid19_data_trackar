import { GoogleGenAI, Type } from "@google/genai";
import { DashboardData, SearchResult } from "../types";

// Ensure API Key is present
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

/**
 * Fetches structured dashboard data using a Schema.
 * Since we can't easily get a large real-time dataset without a specific DB tool,
 * we ask Gemini to generate a realistic dataset based on its internal knowledge base
 * for demonstration of the visualization capabilities.
 */
export const fetchDashboardData = async (): Promise<DashboardData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a JSON dataset representing the current state of COVID-19. Include global totals, a 12-month timeline of global trends, and a comprehensive list of data for at least 50 countries (covering all major regions). For each country, MUST include its own specific 12-month timeline of cases and deaths. Ensure numbers are statistically plausible based on historical data. IMPORTANT: Sort the country list alphabetically by country name.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            global: {
              type: Type.OBJECT,
              properties: {
                totalCases: { type: Type.NUMBER },
                activeCases: { type: Type.NUMBER },
                recovered: { type: Type.NUMBER },
                deaths: { type: Type.NUMBER },
                lastUpdated: { type: Type.STRING },
              },
              required: ["totalCases", "activeCases", "recovered", "deaths", "lastUpdated"],
            },
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  date: { type: Type.STRING, description: "YYYY-MM format" },
                  activeCases: { type: Type.NUMBER },
                  newCases: { type: Type.NUMBER },
                  deaths: { type: Type.NUMBER },
                },
              },
            },
            topCountries: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  country: { type: Type.STRING },
                  isoCode: { type: Type.STRING, description: "2 letter ISO code" },
                  totalCases: { type: Type.NUMBER },
                  activeCases: { type: Type.NUMBER },
                  recovered: { type: Type.NUMBER },
                  deaths: { type: Type.NUMBER },
                  vaccinationRate: { type: Type.NUMBER, description: "Percentage 0-100" },
                  timeline: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        date: { type: Type.STRING, description: "YYYY-MM format" },
                        activeCases: { type: Type.NUMBER },
                        newCases: { type: Type.NUMBER },
                        deaths: { type: Type.NUMBER },
                      },
                    },
                  },
                },
              },
            },
          },
          required: ["global", "timeline", "topCountries"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned from Gemini");
    
    return JSON.parse(text) as DashboardData;
  } catch (error) {
    console.error("Error fetching dashboard data:", error);
    throw error;
  }
};

/**
 * Performs a live search query using Gemini Grounding (Google Search).
 * This allows getting the absolute latest news which might not be in the model's training set.
 */
export const searchLiveInsights = async (query: string): Promise<SearchResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Find the latest information regarding COVID-19 for the following query: "${query}". Summarize the key findings, current statistics if mentioned, and any travel restrictions or major updates.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const answer = response.text || "No results found.";
    
    // Extract grounding metadata for sources
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
      ?.map((chunk: any) => chunk.web ? { title: chunk.web.title, uri: chunk.web.uri } : null)
      .filter((item: any) => item !== null) as { title: string; uri: string }[] || [];

    // Remove duplicates based on URI
    const uniqueSources = Array.from(new Map(sources.map(s => [s.uri, s])).values());

    return {
      answer,
      sources: uniqueSources,
    };
  } catch (error) {
    console.error("Error searching live insights:", error);
    throw error;
  }
};