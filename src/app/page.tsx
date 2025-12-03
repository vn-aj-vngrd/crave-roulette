"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Button } from "@/components/ui/button";
import { MapPin, Utensils, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { lat, lng, error, loading } = useGeolocation();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleStart = () => {
    if (lat && lng) {
      router.push(`/spin?lat=${lat}&lng=${lng}`);
    }
  };

  if (!mounted) return null;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden p-6 text-center">
      {/* Background Decor */}
      <div className="absolute -left-20 -top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl filter" />
      <div className="absolute -bottom-20 -right-20 h-96 w-96 rounded-full bg-secondary/10 blur-3xl filter" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 max-w-2xl"
      >
        <div className="mb-6 flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/20 text-primary shadow-lg shadow-primary/10 backdrop-blur-sm">
            <Utensils className="h-8 w-8" />
          </div>
        </div>

        <h1 className="mb-6 text-5xl font-black tracking-tight text-foreground lg:text-7xl">
          Crave <span className="text-primary">Roulette</span>
        </h1>

        <p className="mb-10 text-xl text-muted-foreground lg:text-2xl">
          Stop scrolling. Start eating. <br />
          Let AI decide your next meal.
        </p>

        <div className="flex flex-col items-center space-y-6">
          {loading ? (
            <div className="flex items-center space-x-3 rounded-full bg-secondary/50 px-6 py-3 text-muted-foreground backdrop-blur-md">
              <MapPin className="h-5 w-5 animate-bounce text-primary" />
              <span className="font-medium">Locating you...</span>
            </div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xs rounded-xl bg-destructive/10 p-6 text-destructive backdrop-blur-md border border-destructive/20"
            >
              <p className="font-bold">Location Error</p>
              <p className="mt-1 text-sm opacity-90">{error}</p>
              <p className="mt-3 text-xs opacity-75">
                Please enable location services to continue.
              </p>
            </motion.div>
          ) : (
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="h-16 rounded-full bg-primary px-10 text-xl font-bold text-primary-foreground shadow-xl shadow-primary/20 hover:bg-primary/90"
                onClick={handleStart}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Deciding
              </Button>
            </motion.div>
          )}
        </div>
      </motion.div>

      <div className="absolute bottom-6 text-xs text-muted-foreground/50">
        Powered by Gemini AI & TomTom
      </div>
    </main>
  );
}
