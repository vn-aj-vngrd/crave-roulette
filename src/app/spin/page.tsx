"use client";

import { Suspense, useEffect, useState } from "react";

import { useRouter, useSearchParams } from "next/navigation";

import { AnimatePresence, motion } from "framer-motion";
import { Edit3, RefreshCw, Sparkles, ThumbsDown } from "lucide-react";

import { ActionCard } from "@/components/ActionCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { LocationSelector } from "@/components/LocationSelector";
import { ManualRestaurantInput } from "@/components/ManualRestaurantInput";
import { RestaurantCard } from "@/components/RestaurantCard";
import { RouletteWheel } from "@/components/RouletteWheel";
import { SpinButton } from "@/components/SpinButton";
import { SpinHeader } from "@/components/SpinHeader";
import { VibeSelector } from "@/components/VibeSelector";
import { Button } from "@/components/ui/button";

import { Restaurant } from "@/types/restaurant";
import { Vibe } from "@/types/vibe";

import {
  getTopPicks,
  searchSpecificRestaurants,
  summarizeRestaurants,
} from "@/app/actions";

type Step =
  | "location"
  | "selection-method"
  | "vibe"
  | "manual-input"
  | "loading"
  | "spin"
  | "result";

function SpinPageContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const lat = parseFloat(searchParams.get("lat") || "0");
  const lng = parseFloat(searchParams.get("lng") || "0");

  const [step, setStep] = useState<Step>("location");
  const [selectedVibe, setSelectedVibe] = useState<Vibe | null>(null);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [winner, setWinner] = useState<Restaurant | null>(null);
  const [vetoedIds, setVetoedIds] = useState<Set<string>>(new Set());
  const [isSpinning, setIsSpinning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [customLocationLabel, setCustomLocationLabel] = useState<string | null>(
    null,
  );

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  // ... rest of the component ...

  if (!mounted) return null; // Avoid hydration mismatch

  const handleLocationSelect = (location: {
    lat: number;
    lng: number;
    label: string;
  }) => {
    router.replace(`/spin?lat=${location.lat}&lng=${location.lng}`);
    setCustomLocationLabel(location.label);
    setStep("selection-method");
  };

  const handleManualSubmit = async (names: string[]) => {
    setStep("loading");
    setError(null);
    setSelectedVibe({
      id: "manual",
      label: "Custom List",
      description: "Manually selected spots",
      emoji: "📝",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);

    try {
      // 1. Search for details
      const foundRestaurants = await searchSpecificRestaurants(names, lat, lng);

      if (foundRestaurants.length < 2) {
        setError(
          "We couldn't find enough valid restaurants from your list. Please check the spelling and try again.",
        );
        setStep("manual-input");
        return;
      }

      // 2. AI Summary
      const curated = await summarizeRestaurants(foundRestaurants);

      setRestaurants(curated);
      setStep("spin");
    } catch (err) {
      console.error(err);
      setError("Something went wrong processing your list. Please try again.");
      setStep("manual-input");
    }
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
    if (step === "location") {
      router.push("/");
    } else if (step === "selection-method") {
      setStep("location");
    } else if (step === "vibe" || step === "manual-input") {
      setStep("selection-method");
    } else {
      setStep("location");
      setSelectedVibe(null);
      setRestaurants([]);
      setWinner(null);
      setVetoedIds(new Set());
      setError(null);
      setCustomLocationLabel(null);
    }
  };

  return (
    <div className="bg-background relative min-h-screen overflow-hidden transition-colors duration-500">
      <div className="from-primary/5 via-background to-background pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))]" />
      <SpinHeader step={step} onBack={handleReset} />

      <div className="relative z-10 container mx-auto flex min-h-screen max-w-2xl flex-col px-4 py-8 pt-24">
        {/* Content */}
        <div className="flex flex-1 flex-col items-center justify-center pb-12">
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-destructive/5 text-destructive border-destructive/10 mb-8 w-full rounded-lg border p-4 text-center text-sm font-medium"
              >
                {error}
              </motion.div>
            )}

            {step === "location" && (
              <motion.div
                key="location"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex w-full flex-col items-center space-y-8"
              >
                <div className="space-y-2 text-center">
                  <h1 className="text-3xl font-black tracking-tight md:text-4xl">
                    Where are <span className="text-primary">you</span>?
                  </h1>
                  <p className="text-muted-foreground text-sm md:text-base">
                    We need your location to find the best spots nearby.
                  </p>
                </div>

                <LocationSelector onSelect={handleLocationSelect} />
              </motion.div>
            )}

            {step === "selection-method" && (
              <motion.div
                key="selection-method"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex w-full flex-col items-center space-y-8"
              >
                <div className="space-y-2 text-center">
                  <h1 className="text-3xl font-black tracking-tight md:text-4xl">
                    How should we <span className="text-primary">choose</span>?
                  </h1>
                  <p className="text-muted-foreground text-sm md:text-base">
                    Let AI curate based on vibe, or enter your own list.
                  </p>
                </div>

                <div className="grid w-full gap-4 md:grid-cols-2">
                  <ActionCard onClick={() => setStep("vibe")} className="p-8">
                    <div className="bg-primary/10 text-primary mb-6 flex h-16 w-16 items-center justify-center rounded-full text-2xl">
                      <Sparkles className="h-8 w-8" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold">Vibe Match</h3>
                    <p className="text-muted-foreground text-sm">
                      Select a mood and let AI find the perfect hidden gems for
                      you.
                    </p>
                  </ActionCard>

                  <ActionCard
                    onClick={() => setStep("manual-input")}
                    className="p-8"
                  >
                    <div className="bg-secondary text-secondary-foreground mb-6 flex h-16 w-16 items-center justify-center rounded-full text-2xl">
                      <Edit3 className="h-8 w-8" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold">Manual Entry</h3>
                    <p className="text-muted-foreground text-sm">
                      Enter your own candidates and let the wheel decide.
                    </p>
                  </ActionCard>
                </div>
              </motion.div>
            )}

            {step === "manual-input" && (
              <motion.div
                key="manual-input"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex w-full flex-col items-center space-y-8"
              >
                <ManualRestaurantInput
                  onSubmit={handleManualSubmit}
                  onCancel={() => setStep("selection-method")}
                />
              </motion.div>
            )}

            {step === "vibe" && (
              <motion.div
                key="vibe"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="flex w-full flex-col items-center space-y-8"
              >
                <div className="space-y-2 text-center">
                  <h1 className="text-3xl font-black tracking-tight md:text-4xl">
                    What&apos;s the{" "}
                    <span className="from-primary bg-linear-to-r to-orange-500 bg-clip-text text-transparent">
                      Vibe
                    </span>
                    ?
                  </h1>
                  <p className="text-muted-foreground text-sm md:text-base">
                    {customLocationLabel
                      ? `Searching near ${customLocationLabel}`
                      : "Select a mood to let AI curate your perfect meal."}
                  </p>
                </div>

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
                  <LoadingSpinner className="text-primary relative h-12 w-12" />
                </div>
                <p className="text-muted-foreground animate-pulse text-sm font-medium tracking-wide uppercase">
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
                  <p className="text-primary animate-pulse text-sm font-bold tracking-[0.2em] uppercase">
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
                    className="border-border hover:bg-secondary hover:text-foreground h-11 flex-1 rounded-lg transition-colors"
                    onClick={handleVeto}
                  >
                    <ThumbsDown className="mr-2 h-4 w-4" />
                    Veto
                  </Button>
                  <Button
                    variant="secondary"
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/80 h-11 flex-1 rounded-lg transition-colors"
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
