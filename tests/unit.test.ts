import { describe, expect, it } from "vitest";

import { calculateDistance } from "../lib/geo";
import { VIBE_OPTIONS } from "../types/vibe";

describe("Geo Utilities", () => {
  it("calculates distance correctly", () => {
    // Distance between New York (40.7128, -74.0060) and London (51.5074, -0.1278)
    // Approx 5570 km
    const dist = calculateDistance(40.7128, -74.006, 51.5074, -0.1278);
    expect(dist).toBeGreaterThan(5500000);
    expect(dist).toBeLessThan(5600000);
  });

  it("returns 0 for same location", () => {
    const dist = calculateDistance(0, 0, 0, 0);
    expect(dist).toBe(0);
  });
});

describe("Vibe Options", () => {
  it("has correct number of vibes", () => {
    expect(VIBE_OPTIONS.length).toBe(6);
  });

  it("contains Chill vibe", () => {
    const chill = VIBE_OPTIONS.find((v) => v.id === "chill");
    expect(chill).toBeDefined();
    expect(chill?.label).toBe("Chill");
  });
});
