"use client";

import { useState, Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { VibeSelector } from "@/components/VibeSelector";
import { RouletteWheel } from "@/components/RouletteWheel";
import { SpinButton } from "@/components/SpinButton";
import { RestaurantCard } from "@/components/RestaurantCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { getTopPicks } from "@/app/actions";
import { Vibe } from "@/types/vibe";
import { Restaurant } from "@/types/restaurant";
import { ArrowLeft, RefreshCw, ThumbsDown, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function SpinPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const lat = parseFloat(searchParams.get("lat") || "0");
  const lng = parseFloat(searchParams.get("lng") || "0");

  const [step, setStep] = useState<"vibe" | "loading" | "spin" | "result">(
    "vibe",
  );
  const [selectedVibe, setSelectedVibe] = useState<Vibe | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [winner, setWinner] = useState<Restaurant | null>(null);
  const [vetoedIds, setVetoedIds] = useState<Set<string>>(new Set());
  const [isSpinning, setIsSpinning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Check system preference or local storage
    if (typeof window !== "undefined") {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark");
  };

  const handleVibeSelect = async (vibe: Vibe) => {
    setSelectedVibe(vibe);
    setStep("loading");
    setError(null);

    try {
      const results = await getTopPicks(lat, lng, vibe);
      if (results.length === 0) {
        setError("No restaurants found matching this vibe nearby.");
        setStep("vibe");
        return;
      }
      setRestaurants(results.slice(0, 12));
      setStep("spin");
    } catch (err) {
      console.error(err);
      setError("Failed to fetch restaurants. Please try again.");
      setStep("vibe");
    }
  };

  const handleSpin = () => {
    setIsSpinning(true);
  };

  const handleSpinComplete = (result: Restaurant) => {
    setIsSpinning(false);
    setWinner(result);
    setStep("result");
  };

  const handleVeto = () => {
    if (!winner) return;

    const newVetoed = new Set(vetoedIds);
    newVetoed.add(winner.id);
    setVetoedIds(newVetoed);

    const remaining = restaurants.filter((r) => !newVetoed.has(r.id));

    if (remaining.length === 0) {
      setError("You have vetoed all options! Try a different vibe?");
      setStep("vibe");
      return;
    }

    setRestaurants(remaining);
    setWinner(null);
    setStep("spin");
  };

  const handleReset = () => {
    if (step === "vibe") {
      router.push("/");
    } else {
      setStep("vibe");
      setSelectedVibe(null);
      setRestaurants([]);
      setWinner(null);
      setVetoedIds(new Set());
      setError(null);
    }
  };

  return (
    <div className="relative min-h-screen bg-background transition-colors duration-500">
      <div className="container relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-8">
        {/* Header */}
        <div className="mb-12 flex items-center justify-between">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleReset}
            className="rounded-full hover:bg-secondary"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <h1 className="text-xl font-bold tracking-tight text-foreground uppercase">
            {step === "vibe" && "Choose Vibe"}
            {step === "loading" && "Curating"}
            {step === "spin" && "Spin"}
            {step === "result" && "Match Found"}
          </h1>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full hover:bg-secondary"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col items-center justify-center pb-12">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-8 w-full rounded-lg bg-destructive/5 p-4 text-center text-sm font-medium text-destructive border border-destructive/10"
              >
                {error}
              </motion.div>
            )}

            {step === "vibe" && (
              <motion.div
                key="vibe"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="w-full flex justify-center"
              >
                <VibeSelector
                  selectedVibe={selectedVibe}
                  onSelect={handleVibeSelect}
                />
              </motion.div>
            )}

            {step === "loading" && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center space-y-8 text-center"
              >
                <div className="relative">
                  <LoadingSpinner className="relative h-12 w-12 text-primary" />
                </div>
                <p className="text-sm font-medium text-muted-foreground tracking-wide uppercase animate-pulse">
                  Curating options...
                </p>
              </motion.div>
            )}

            {step === "spin" && (
              <motion.div
                key="spin"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col items-center space-y-16"
              >
                <RouletteWheel
                  restaurants={restaurants}
                  onSpinComplete={handleSpinComplete}
                  isSpinning={isSpinning}
                  vibeLabel={selectedVibe?.label}
                />
                {!isSpinning && <SpinButton onClick={handleSpin} />}
                {isSpinning && (
                  <p className="animate-pulse text-sm font-bold text-primary tracking-[0.2em] uppercase">
                    Spinning...
                  </p>
                )}
              </motion.div>
            )}

            {step === "result" && winner && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="flex w-full flex-col items-center space-y-8"
              >
                <RestaurantCard restaurant={winner} />

                <div className="flex w-full max-w-md space-x-3">
                  <Button
                    variant="outline"
                    className="h-11 flex-1 rounded-lg border-border hover:bg-secondary hover:text-foreground transition-colors"
                    onClick={handleVeto}
                  >
                    <ThumbsDown className="mr-2 h-4 w-4" />
                    Veto
                  </Button>
                  <Button
                    variant="secondary"
                    className="h-11 flex-1 rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                    onClick={() => setStep("spin")}
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Spin Again
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function SpinPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center">
          <LoadingSpinner />
        </div>
      }
    >
      <SpinPageContent />
    </Suspense>
  );
}
