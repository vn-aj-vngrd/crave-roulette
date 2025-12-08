"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Sparkles } from "lucide-react";

import { LandingFooter } from "@/components/LandingFooter";
import { LandingHeader } from "@/components/LandingHeader";
import { StartButton } from "@/components/StartButton";

import { useGeolocation } from "@/hooks/useGeolocation";

export default function Home() {
  const { lat, lng, error, loading } = useGeolocation();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  const handleStart = () => {
    if (lat && lng) {
      router.push(`/spin?lat=${lat}&lng=${lng}`);
    }
  };

  if (!mounted) return null;

  return (
    <div className="bg-background text-foreground selection:bg-primary/20 relative flex h-screen flex-col overflow-hidden">
      {/* Global Background Glow */}
      <div className="bg-primary/5 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <LandingHeader />

      <main className="container mx-auto flex flex-1 flex-col items-center justify-center px-6">
        {/* Left Column: Hero Content */}
        <div className="flex max-w-3xl flex-col items-center space-y-8 text-center">
          <div className="bg-secondary/50 border-border/50 text-muted-foreground inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-sm">
            <Sparkles className="text-primary h-4 w-4" />
            <span>AI-Powered Dining Decisions</span>
          </div>

          <h1 className="text-5xl font-black tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl lg:leading-[0.9]">
            Decide <br />
            <span className="from-primary bg-linear-to-r to-orange-500 bg-clip-text text-transparent">
              What to Eat
            </span>
          </h1>

          <p className="text-muted-foreground max-w-xl text-lg leading-relaxed md:text-xl">
            Stop the endless scrolling. Tell us your vibe, and let fate (and AI)
            decide your next meal in seconds.
          </p>

          <div className="pt-4">
            <StartButton
              loading={loading}
              error={error}
              onClick={handleStart}
            />
          </div>
        </div>
      </main>

      <div className="absolute right-0 bottom-4 left-0">
        <LandingFooter compact />
      </div>
    </div>
  );
}
