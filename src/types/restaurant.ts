export interface Restaurant {
  id: string;
  name: string;
  address: string;
  category: string;
  distance: number; // in meters
  lat: number;
  lng: number;
  rating?: number; // Optional as TomTom Search API might not provide it directly without POI details
  priceRange?: string; // e.g. $, $$, $$$
  vibeReasoning?: string; // AI generated reasoning for why this fits the vibe
}
