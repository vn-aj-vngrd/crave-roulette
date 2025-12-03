"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";

export default function Home() {
  const { lat, lng, error, loading } = useGeolocation();
  const router = useRouter();

  useEffect(() => {
    if (lat && lng) {
      // Auto-redirect or just enable the button?
      // Let's enable the button to give user control.
    }
  }, [lat, lng]);

  const handleStart = () => {
    if (lat && lng) {
      router.push(`/spin?lat=${lat}&lng=${lng}`);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Crave <span className="text-primary">Roulette</span>
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Can't decide where to eat? Let fate (and AI) decide.
        </p>
      </div>

      <div className="flex flex-col items-center space-y-4">
        {loading ? (
          <div className="flex items-center space-x-2 text-muted-foreground">
            <MapPin className="animate-bounce" />
            <span>Locating you...</span>
          </div>
        ) : error ? (
          <div className="max-w-xs rounded-md bg-destructive/10 p-4 text-destructive">
            <p className="font-medium">Location Error</p>
            <p className="text-sm">{error}</p>
            <p className="mt-2 text-xs text-muted-foreground">
              Please enable location services to use this app.
            </p>
          </div>
        ) : (
          <Button size="lg" className="h-14 px-8 text-lg" onClick={handleStart}>
            Start Deciding
          </Button>
        )}
      </div>
    </main>
  );
}
