"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

import { GeminiResponse } from "@/types/gemini";
import { Restaurant } from "@/types/restaurant";
import { TomTomResponse, TomTomResult } from "@/types/tomtom";
import { Vibe } from "@/types/vibe";

const TOMTOM_API_KEY = process.env.TOMTOM_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!TOMTOM_API_KEY) {
  console.error("TOMTOM_API_KEY is not set");
}

if (!GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is not set");
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY || "");

export async function searchRestaurants(
  lat: number,
  lng: number,
  radius: number = 2000, // Default 2km
): Promise<Restaurant[]> {
  if (!TOMTOM_API_KEY) throw new Error("TomTom API Key missing");

  const url = `https://api.tomtom.com/search/2/search/restaurant.json?key=${TOMTOM_API_KEY}&lat=${lat}&lon=${lng}&radius=${radius}&limit=20&categorySet=7315`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`TomTom API error: ${res.statusText}`);
    }
    const data: TomTomResponse = await res.json();

    return data.results.map((result: TomTomResult) => ({
      id: result.id,
      name: result.poi.name,
      address: result.address.freeformAddress,
      category: result.poi.categories[0] || "Restaurant",
      distance: result.dist,
      lat: result.position.lat,
      lng: result.position.lon,
      rating: undefined, // TomTom Search doesn't provide rating in this endpoint usually
    }));
  } catch (error) {
    console.error("Error fetching restaurants:", error);
    return [];
  }
}

export async function curateRestaurants(
  restaurants: Restaurant[],
  vibe: Vibe,
): Promise<Restaurant[]> {
  if (!GEMINI_API_KEY) throw new Error("Gemini API Key missing");
  if (restaurants.length === 0) return [];

  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  const prompt = `
    You are a local dining expert.
    I have a list of restaurants and a desired "Vibe".
    
    Vibe: "${vibe.label}" - ${vibe.description}
    
    Restaurants:
    ${JSON.stringify(
      restaurants.map((r) => ({
        id: r.id,
        name: r.name,
        categories: r.category,
      })),
    )}
    
    Task:
    1. Analyze which restaurants best fit the vibe.
    2. Return a JSON object with a "recommendations" array.
    3. Each item in the array must have:
       - "restaurantId": string (matching the input id)
       - "matchScore": number (0-100)
       - "reasoning": string (short explanation why it fits)
    4. Only include restaurants with a matchScore > 50.
    5. Sort by matchScore descending.
    
    Return ONLY valid JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Clean up markdown code blocks if present
    const jsonString = text.replace(/```json\n|\n```/g, "").trim();
    const data: GeminiResponse = JSON.parse(jsonString);

    // Merge AI data back into restaurant objects
    const curated = restaurants
      .filter((r) =>
        data.recommendations.some((rec) => rec.restaurantId === r.id),
      )
      .map((r) => {
        const analysis = data.recommendations.find(
          (rec) => rec.restaurantId === r.id,
        );
        return {
          ...r,
          vibeReasoning: analysis?.reasoning,
        };
      });

    // Sort by the order returned by AI (which should be score descending)
    const sortedCurated = data.recommendations
      .map((rec) => curated.find((r) => r.id === rec.restaurantId))
      .filter((r) => r !== undefined) as Restaurant[];

    return sortedCurated;
  } catch (error) {
    console.error("Error curating restaurants:", error);
    // Fallback: return original list if AI fails
    return restaurants;
  }
}

export async function getTopPicks(
  lat: number,
  lng: number,
  vibe: Vibe,
): Promise<Restaurant[]> {
  const allRestaurants = await searchRestaurants(lat, lng);
  console.log("All restaurants:", allRestaurants);
  const curated = await curateRestaurants(allRestaurants, vibe);
  return curated;
}

export async function geocodeLocation(
  query: string,
): Promise<{ lat: number; lng: number; label: string } | null> {
  if (!TOMTOM_API_KEY) throw new Error("TomTom API Key missing");

  const url = `https://api.tomtom.com/search/2/geocode/${encodeURIComponent(query)}.json?key=${TOMTOM_API_KEY}&limit=1`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`TomTom API error: ${res.statusText}`);
    }
    const data = await res.json();

    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      return {
        lat: result.position.lat,
        lng: result.position.lon,
        label: result.address.freeformAddress,
      };
    }
    return null;
  } catch (error) {
    console.error("Error geocoding location:", error);
    return null;
  }
}

export async function reverseGeocode(
  lat: number,
  lng: number,
): Promise<{ lat: number; lng: number; label: string } | null> {
  if (!TOMTOM_API_KEY) throw new Error("TomTom API Key missing");

  const url = `https://api.tomtom.com/search/2/reverseGeocode/${lat},${lng}.json?key=${TOMTOM_API_KEY}`;

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`TomTom API error: ${res.statusText}`);
    }
    const data = await res.json();

    if (data.addresses && data.addresses.length > 0) {
      const result = data.addresses[0];
      return {
        lat: lat,
        lng: lng,
        label: result.address.freeformAddress,
      };
    }
    return null;
  } catch (error) {
    console.error("Error reverse geocoding location:", error);
    return null;
  }
}

export async function searchSpecificRestaurants(
  names: string[],
  lat: number,
  lng: number,
): Promise<Restaurant[]> {
  if (!TOMTOM_API_KEY) throw new Error("TomTom API Key missing");

  const results = await Promise.all(
    names.map(async (name) => {
      // Search with a larger radius (5km) to find specific places
      const url = `https://api.tomtom.com/search/2/search/${encodeURIComponent(
        name,
      )}.json?key=${TOMTOM_API_KEY}&lat=${lat}&lon=${lng}&limit=1&radius=5000&categorySet=7315`;

      try {
        const res = await fetch(url);
        if (res.ok) {
          const data: TomTomResponse = await res.json();
          if (data.results && data.results.length > 0) {
            const result = data.results[0];

            // Check if the found restaurant roughly matches the user input
            // This prevents "test1" from turning into a random "Tesco" or "Test Kitchen" unless it's close
            const resultName = result.poi.name.toLowerCase();
            const inputName = name.toLowerCase();

            // Simple validation: strictly check if one contains the other
            const match =
              resultName.includes(inputName) || inputName.includes(resultName);

            if (match) {
              return {
                id: result.id,
                name: result.poi.name,
                address: result.address.freeformAddress,
                category: result.poi.categories[0] || "Restaurant",
                distance: result.dist,
                lat: result.position.lat,
                lng: result.position.lon,
                rating: undefined,
              } as Restaurant;
            }
          }
        }
      } catch (e) {
        console.error(`Error searching for ${name}:`, e);
      }

      // Fallback for custom entries or API failures
      return {
        id: `manual-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: name,
        address: "Custom Entry",
        category: "Custom",
        distance: 0,
        lat: lat,
        lng: lng,
        rating: undefined,
      } as Restaurant;
    }),
  );

  return results;
}

export async function summarizeRestaurants(
  restaurants: Restaurant[],
): Promise<Restaurant[]> {
  if (!GEMINI_API_KEY) throw new Error("Gemini API Key missing");
  if (restaurants.length === 0) return [];

  // Filter out custom entries from the AI analysis
  const restaurantsToAnalyze = restaurants.filter(
    (r) => r.category !== "Custom",
  );

  // If we only have custom entries, return early with static messages
  if (restaurantsToAnalyze.length === 0) {
    return restaurants.map((r) => ({
      ...r,
      vibeReasoning: "Custom entry. No insights available.",
    }));
  }

  const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

  const prompt = `
    You are a local dining expert.
    I have a list of restaurants.
    
    Restaurants:
    ${JSON.stringify(
      restaurantsToAnalyze.map((r) => ({
        id: r.id,
        name: r.name,
        categories: r.category,
      })),
    )}
    
    Task:
    1. Write a short, punchy 1-sentence "vibe check" or summary for each restaurant. Why is it good?
    2. Return a JSON object with a "summaries" array.
    3. Each item in the array must have:
       - "restaurantId": string (matching the input id)
       - "summary": string
    
    Return ONLY valid JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const jsonString = text.replace(/```json\n|\n```/g, "").trim();
    const data: { summaries: { restaurantId: string; summary: string }[] } =
      JSON.parse(jsonString);

    if (data.summaries && Array.isArray(data.summaries)) {
      return restaurants.map((r) => {
        if (r.category === "Custom") {
          return {
            ...r,
            vibeReasoning: "Custom entry. No insights available.",
          };
        }

        const summary = data.summaries.find((s) => s.restaurantId === r.id);
        return {
          ...r,
          vibeReasoning: summary?.summary || "A great local spot!",
        };
      });
    }
    // Fallback if AI response is malformed
    return restaurants.map((r) => ({
      ...r,
      vibeReasoning:
        r.category === "Custom"
          ? "Custom entry. No insights available."
          : "A great choice!",
    }));
  } catch (error) {
    console.error("Error summarizing restaurants:", error);
    return restaurants.map((r) => ({
      ...r,
      vibeReasoning:
        r.category === "Custom"
          ? "Custom entry. No insights available."
          : "A great choice!",
    }));
  }
}
