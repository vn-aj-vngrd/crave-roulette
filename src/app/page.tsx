"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { Heart, Shuffle, Zap } from "lucide-react";

import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";
import { LandingFooter } from "@/components/LandingFooter";
import { LandingHeader } from "@/components/LandingHeader";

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
    <div className="bg-background text-foreground selection:bg-primary/20 relative flex min-h-screen flex-col overflow-hidden">
      <LandingHeader />
      <main className="flex flex-1 flex-col">
        <HeroSection loading={loading} error={error} onStart={handleStart} />

        {/* Features / Hook Section */}
        <section className="bg-secondary/30 border-border/50 border-y px-6 py-20 backdrop-blur-sm">
          <div className="mx-auto w-full max-w-5xl">
            <div className="grid gap-8 md:grid-cols-3">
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
