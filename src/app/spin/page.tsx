"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { VibeSelector } from "@/components/VibeSelector";
import { RouletteWheel } from "@/components/RouletteWheel";
import { SpinButton } from "@/components/SpinButton";
import { RestaurantCard } from "@/components/RestaurantCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { getTopPicks } from "@/app/actions";
import { Vibe } from "@/types/vibe";
import { Restaurant } from "@/types/restaurant";
import { ArrowLeft, RefreshCw, ThumbsDown } from "lucide-react";

function SpinPageContent() {
  const searchParams = useSearchParams();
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
      setRestaurants(results);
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
    setStep("vibe");
    setSelectedVibe(null);
    setRestaurants([]);
    setWinner(null);
    setVetoedIds(new Set());
    setError(null);
  };

  return (
    <div className="container mx-auto flex min-h-screen max-w-md flex-col px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={handleReset}>
          <ArrowLeft className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-bold">
          {step === "vibe" && "Choose Your Vibe"}
          {step === "loading" && "Curating..."}
          {step === "spin" && "Spin the Wheel"}
          {step === "result" && "We found a match!"}
        </h1>
        <div className="w-10" /> {/* Spacer */}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-center">
        {error && (
          <div className="mb-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive">
            {error}
          </div>
        )}

        {step === "vibe" && (
          <VibeSelector
            selectedVibe={selectedVibe}
            onSelect={handleVibeSelect}
          />
        )}

        {step === "loading" && (
          <div className="flex flex-col items-center space-y-4 text-center">
            <LoadingSpinner className="h-12 w-12 text-primary" />
            <p className="text-muted-foreground">
              AI is analyzing restaurants nearby...
            </p>
          </div>
        )}

        {step === "spin" && (
          <div className="flex flex-col items-center space-y-8">
            <RouletteWheel
              restaurants={restaurants}
              onSpinComplete={handleSpinComplete}
              isSpinning={isSpinning}
            />
            {!isSpinning && <SpinButton onClick={handleSpin} />}
            {isSpinning && (
              <p className="animate-pulse text-lg font-medium text-primary">
                Deciding your fate...
              </p>
            )}
          </div>
        )}

        {step === "result" && winner && (
          <div className="flex w-full flex-col items-center space-y-6">
            <RestaurantCard restaurant={winner} />

            <div className="flex w-full space-x-4">
              <Button
                variant="outline"
                className="flex-1 border-destructive text-destructive hover:bg-destructive/10"
                onClick={handleVeto}
              >
                <ThumbsDown className="mr-2 h-4 w-4" />
                Veto
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setStep("spin")}
              >
                <RefreshCw className="mr-2 h-4 w-4" />
                Spin Again
              </Button>
            </div>
          </div>
        )}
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
