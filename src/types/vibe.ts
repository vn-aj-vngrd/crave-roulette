export type VibeType =
  | "Chill"
  | "Date Night"
  | "Budget"
  | "Quick Bite"
  | "Hidden Gem"
  | "Chaotic";

export interface Vibe {
  id: string;
  label: VibeType;
  description: string;
  emoji: string;
}

export const VIBE_OPTIONS: Vibe[] = [
  {
    id: "chill",
    label: "Chill",
    description: "Relaxed atmosphere, good for hanging out",
    emoji: "😌",
  },
  {
    id: "date-night",
    label: "Date Night",
    description: "Romantic, intimate, impressive",
    emoji: "🕯️",
  },
  {
    id: "budget",
    label: "Budget",
    description: "Good food that won't break the bank",
    emoji: "💸",
  },
  {
    id: "quick-bite",
    label: "Quick Bite",
    description: "Fast service, grab and go",
    emoji: "🏃",
  },
  {
    id: "hidden-gem",
    label: "Hidden Gem",
    description: "Underrated spots, local favorites",
    emoji: "💎",
  },
  {
    id: "chaotic",
    label: "Chaotic",
    description: "Loud, busy, high energy",
    emoji: "🤪",
  },
];
