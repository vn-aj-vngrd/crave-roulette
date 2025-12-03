"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useGeolocation } from "@/hooks/useGeolocation";
import { Button } from "@/components/ui/button";
import {
  MapPin,
  Sparkles,
  ArrowRight,
  Zap,
  Heart,
  Shuffle,
} from "lucide-react";
import { motion } from "framer-motion";
import { LandingHeader } from "@/components/LandingHeader";
import { LandingFooter } from "@/components/LandingFooter";
import { StartButton } from "@/components/StartButton";
import { HeroSection } from "@/components/HeroSection";
import { FeatureCard } from "@/components/FeatureCard";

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
    <div className="relative min-h-screen flex flex-col bg-background text-foreground overflow-hidden selection:bg-primary/20">
      <LandingHeader />
      <main className="flex-1 flex flex-col">
        <HeroSection loading={loading} error={error} onStart={handleStart} />

        {/* Features / Hook Section */}
        <section className="py-20 px-6 bg-secondary/30 border-y border-border/50 backdrop-blur-sm">
          <div className="w-full max-w-5xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Instant Decisions",
                  desc: "No more 30-minute debates. Get a curated pick in seconds.",
                },
                {
                  icon: Heart,
                  title: "Vibe Matched",
                  desc: "Romantic date? Quick bite? We find spots that match your mood.",
                },
                {
                  icon: Shuffle,
                  title: "Discover Gems",
                  desc: "Break your routine. Find highly-rated local favorites you missed.",
                },
              ].map((feature, i) => (
                <FeatureCard
                  key={i}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.desc}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
