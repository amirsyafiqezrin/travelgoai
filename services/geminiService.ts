import { GoogleGenAI } from "@google/genai";
import { GenerateItineraryParams, TripItinerary } from "../types";

export const generateItinerary = async (
  params: GenerateItineraryParams
): Promise<TripItinerary> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // Dynamic instructions based on constraints
    const halalInstruction = params.isHalal
      ? `CRITICAL HALAL REQUIREMENT:
         1. ONLY recommend Halal-friendly or Muslim-friendly restaurants (no pork, no alcohol-focused dining).
         2. EXCLUDE all haram locations: No bars, pubs, night clubs, casinos, wineries, or erotic shows.
         3. Replace nightlife with night markets, observation decks, or late-night cafes.
         4. Highlight Halal certification if known.`
      : "";

    const SYSTEM_PROMPT = `
      You are an expert travel planner. Create highly detailed, accurate itineraries based on real-world data.

      USER CONSTRAINTS:
      - Destination: ${params.destination}
      - Month of Travel: ${params.month} (DETERMINE SEASON BASED ON THIS)
      - Budget: ${params.budget} ${params.currency} (Total)
      - Halal Mode: ${params.isHalal ? "ON" : "OFF"}
      - Interests: ${params.interests.join(", ")}

      STRICT RULES:
      1. **Seasonality**: Activities MUST fit the weather in ${params.destination} during ${params.month}. If it's winter, do not suggest beaches/outdoor swimming unless tropical. Suggest seasonal clothing in tips.
      2. **Geography & Logistics**: DO NOT jump between far-away places. Group activities by neighborhood.
      3. **Dining (Proximity Rule)**: Lunch MUST be near the morning activity. Dinner MUST be near the evening activity. DO NOT suggest restaurants in other cities.
      4. **Real Data**: Use real place names, prices, and addresses.
      ${halalInstruction}

      RETURN ONLY CLEAN JSON matching this structure:
      {
        "summary": "Engaging 2-sentence summary.",
        "seasonalNotes": "Specific weather/crowd notes for ${params.month}.",
        "overview": {
          "bestTimeToVisit": "Is this peak/off-peak?",
          "localTransportation": {
             "type": "e.g., Metro & Walking",
             "cardName": "Specific IC card name (e.g., Suica, Octopus, Nol)",
             "costEstimate": "Daily transport cost",
             "tips": ["Tap in/out rule", "Etiquette rule"]
          },
          "estimatedTripBudget": "Total range in ${params.currency}"
        },
        "accommodation": {
          "recommended": {
             "name": "Hotel Name",
             "rating": "4.5",
             "priceLevel": "$$",
             "address": "Address",
             "googleUrl": "https://google.com/maps/search/?api=1&query=..."
          },
          "alternativeAreas": [
            {"areaName": "Name of neighborhood", "reason": "Why it fits the user style"}
          ]
        },
        "dailyPlan": [
          {
            "day": 1,
            "title": "Theme of the day",
            "dailyEstimatedCost": "Total for day",
            "activities": [
              {
                "place": "Place Name",
                "description": "What to do here",
                "travelTime": "15 min train from previous",
                "rating": "4.7",
                "priceLevel": "$$",
                "address": "Address",
                "googleUrl": "https://google.com/maps/search/?api=1&query=..."
              }
            ],
            "meals": {
              "breakfast": { "name": "Name", "cuisine": "Type", "rating": "4.5", "priceLevel": "$", "address": "Address", "googleUrl": "..." },
              "lunch": { "name": "Name (NEAR MORNING ACTIVITY)", "cuisine": "Type", "rating": "4.5", "priceLevel": "$$", "address": "Address", "googleUrl": "..." },
              "dinner": { "name": "Name (NEAR EVENING ACTIVITY)", "cuisine": "Type", "rating": "4.5", "priceLevel": "$$", "address": "Address", "googleUrl": "..." },
              "snack": { "name": "Cafe/Street Food", "cuisine": "Type", "rating": "4.5", "priceLevel": "$", "address": "Address", "googleUrl": "..." }
            }
          }
        ],
        "tips": {
          "visa": "Brief visa info",
          "currency": "Exchange tips",
          "etiquette": "Cultural norms",
          "safety": "Safety & scams",
          "packing": "What to wear for ${params.month}",
          "simCards": "Connectivity advice"
        }
      }
    `;

    const userPrompt = `Generate a ${params.duration}-day itinerary for ${params.destination}.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    const data = JSON.parse(text) as TripItinerary;
    return data;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw error;
  }
};