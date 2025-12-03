"use client";

import { useState, useEffect } from "react";
import { motion, useAnimation, PanInfo } from "framer-motion";
import { Restaurant } from "@/types/restaurant";

interface RouletteWheelProps {
  restaurants: Restaurant[];
  onSpinComplete: (winner: Restaurant) => void;
  isSpinning: boolean;
}

export function RouletteWheel({
  restaurants,
  onSpinComplete,
  isSpinning,
}: RouletteWheelProps) {
  const controls = useAnimation();
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    if (isSpinning && restaurants.length > 0) {
      spin();
    }
  }, [isSpinning, restaurants]);

  const spin = async () => {
    // Randomize the number of full rotations (5 to 10) + random segment offset
    const segmentAngle = 360 / restaurants.length;
    const fullRotations = 360 * (5 + Math.floor(Math.random() * 5));
    const randomOffset = Math.floor(Math.random() * restaurants.length);
    const targetRotation =
      rotation + fullRotations + randomOffset * segmentAngle;

    await controls.start({
      rotate: targetRotation,
      transition: {
        duration: 4,
        ease: [0.2, 0.8, 0.2, 1], // Cubic bezier for "spin down" feel
      },
    });

    setRotation(targetRotation);

    // Calculate winner based on final rotation
    // The wheel rotates clockwise. The pointer is usually at the top (0 degrees).
    // We need to normalize rotation to 0-360
    const normalizedRotation = targetRotation % 360;
    // The segment at the top is determined by the rotation.
    // If 0 rotation, index 0 is at top (assuming we render index 0 at top).
    // If we rotate 90 deg (clockwise), index X moves...
    // Let's simplify: We just picked a randomOffset. That offset corresponds to the winner.
    // However, visual sync is important.

    // Actually, let's just pick the winner first, then calculate rotation to land on it.
    // But I already did the random offset.
    // Let's map the offset to the index.
    // If we have N segments.
    // Segment 0 covers [0, 360/N] ? Or centered at 0?
    // Let's assume segment 0 is at 12 o'clock.
    // Rotating by segmentAngle moves segment N-1 to 12 o'clock?

    // Let's keep it simple: The winner is the one determined by the randomOffset.
    // If we added (randomOffset * segmentAngle), we moved the wheel by that amount.
    // If we rotate by 1 segment angle, the previous item takes the spot.
    // So if we rotate by K * segmentAngle, the item at index (N - K % N) % N is at the top.

    const winningIndex =
      (restaurants.length - (randomOffset % restaurants.length)) %
      restaurants.length;
    onSpinComplete(restaurants[winningIndex]);
  };

  if (restaurants.length === 0) {
    return (
      <div className="flex h-64 w-64 items-center justify-center rounded-full bg-muted text-muted-foreground">
        No Options
      </div>
    );
  }

  const segmentAngle = 360 / restaurants.length;

  return (
    <div className="relative flex h-80 w-80 items-center justify-center overflow-hidden">
      {/* Pointer */}
      <div className="absolute top-0 z-10 h-8 w-8 -translate-y-1/2 rotate-180 text-primary">
        ▼
      </div>

      {/* Wheel */}
      <motion.div
        className="relative h-full w-full rounded-full border-4 border-primary bg-card shadow-xl"
        animate={controls}
        style={{ rotate: rotation }}
      >
        {restaurants.map((restaurant, index) => (
          <div
            key={restaurant.id}
            className="absolute left-1/2 top-1/2 h-1/2 w-[2px] origin-bottom bg-border"
            style={{
              transform: `rotate(${index * segmentAngle}deg) translateX(-50%)`,
            }}
          >
            <div
              className="absolute left-1/2 top-8 -translate-x-1/2 text-xs font-medium"
              style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
              }}
            >
              {restaurant.name.length > 15
                ? restaurant.name.substring(0, 15) + "..."
                : restaurant.name}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
