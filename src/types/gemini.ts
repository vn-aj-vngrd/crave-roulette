export interface GeminiRestaurantAnalysis {
  restaurantId: string;
  matchScore: number; // 0-100 confidence score
  reasoning: string; // Why this restaurant fits the requested vibe
}

export interface GeminiResponse {
  recommendations: GeminiRestaurantAnalysis[];
}
