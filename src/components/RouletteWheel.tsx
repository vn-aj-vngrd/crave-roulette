import { useCallback, useEffect, useRef } from "react";

import { animate, motion, useMotionValue } from "framer-motion";

import { Restaurant } from "@/types/restaurant";

interface RouletteWheelProps {
  restaurants: Restaurant[];
  onSpinComplete: (winner: Restaurant) => void;
  isSpinning: boolean;
  vibeLabel?: string;
}

const THEME_COLORS = [
  { bg: "var(--primary)", text: "var(--primary-foreground)" },
  { bg: "var(--secondary)", text: "var(--secondary-foreground)" },
  { bg: "var(--foreground)", text: "var(--background)" },
];

export function RouletteWheel({
  restaurants,
  onSpinComplete,
  isSpinning,
}: RouletteWheelProps) {
  const rotation = useMotionValue(0);
  const hasSpun = useRef(false);

  useEffect(() => {
    // Idle animation
    if (!isSpinning && !hasSpun.current) {
      const animation = animate(rotation, rotation.get() + 360, {
        duration: 40,
        ease: "linear",
        repeat: Infinity,
      });
      return () => animation.stop();
    }
  }, [isSpinning, rotation]);

  const spin = useCallback(async () => {
    const currentRotation = rotation.get();
    const segmentAngle = 360 / restaurants.length;
    const winningIndex = Math.floor(Math.random() * restaurants.length);

    // Calculate target to land on the winner
    // The pointer is at -90deg (top), so we need to align the winner there.
    // However, the rendering logic rotates slices.
    // Let's stick to the previous logic which worked:
    // centerOfWinner = (winningIndex + 0.5) * segmentAngle
    // targetMod = 360 - centerOfWinner

    const centerOfWinner = (winningIndex + 0.5) * segmentAngle;
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 3)); // 5-8 spins

    const currentMod = currentRotation % 360;
    const targetMod = 360 - centerOfWinner;
    let diff = targetMod - currentMod;
    if (diff < 0) diff += 360;

    const targetRotation = currentRotation + extraSpins + diff;

    await animate(rotation, targetRotation, {
      duration: 5,
      ease: [0.25, 0.1, 0.25, 1], // Cubic bezier for "spin" feel
    });

    onSpinComplete(restaurants[winningIndex]);
  }, [rotation, restaurants, onSpinComplete]);

  useEffect(() => {
    if (isSpinning && restaurants.length > 0) {
      hasSpun.current = true;
      spin();
    }
  }, [isSpinning, restaurants, spin]);

  if (restaurants.length === 0) {
    return (
      <div className="bg-muted/20 text-muted-foreground border-muted flex h-64 w-64 items-center justify-center rounded-full border-2 border-dashed backdrop-blur-sm">
        No Options
      </div>
    );
  }

  const total = restaurants.length;
  const segmentAngle = 360 / total;

  return (
    <div className="relative flex h-80 w-80 items-center justify-center md:h-96 md:w-96">
      {/* Pointer */}
      <div className="text-primary absolute -top-6 z-20 h-8 w-8 drop-shadow-md md:-top-8 md:h-10 md:w-10">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 22L2 2h20L12 22z" />
        </svg>
      </div>

      {/* Wheel */}
      <div className="ring-border relative h-full w-full rounded-full shadow-2xl ring-1">
        <motion.div className="h-full w-full" style={{ rotate: rotation }}>
          <div className="relative h-full w-full overflow-hidden rounded-full">
            {restaurants.map((restaurant, index) => {
              const startAngle = index * segmentAngle - 90;
              const themeColor = THEME_COLORS[index % THEME_COLORS.length];

              return (
                <div
                  key={index}
                  className="absolute top-0 left-0 h-full w-full origin-center"
                  style={{
                    clipPath: `polygon(50% 50%, ${
                      50 + 100 * Math.cos((startAngle * Math.PI) / 180)
                    }% ${50 + 100 * Math.sin((startAngle * Math.PI) / 180)}%, ${
                      50 +
                      100 *
                        Math.cos(
                          ((startAngle + segmentAngle / 2) * Math.PI) / 180,
                        )
                    }% ${
                      50 +
                      100 *
                        Math.sin(
                          ((startAngle + segmentAngle / 2) * Math.PI) / 180,
                        )
                    }%, ${
                      50 +
                      100 *
                        Math.cos(((startAngle + segmentAngle) * Math.PI) / 180)
                    }% ${
                      50 +
                      100 *
                        Math.sin(((startAngle + segmentAngle) * Math.PI) / 180)
                    }%)`,
                    backgroundColor: themeColor.bg,
                  }}
                >
                  <div
                    className="absolute max-w-[85px] truncate text-[10px] font-bold tracking-wider uppercase md:max-w-[110px] md:text-xs"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${startAngle + segmentAngle / 2}deg) translate(70px, -50%)`,
                      transformOrigin: "0 0",
                      color: themeColor.text,
                    }}
                  >
                    {restaurant.name}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Center Hub */}
        <div className="bg-background ring-background absolute top-1/2 left-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] ring-4 md:h-20 md:w-20">
          <div className="bg-primary/20 ring-primary/50 h-3 w-3 rounded-full ring-1" />
        </div>
      </div>
    </div>
  );
}
