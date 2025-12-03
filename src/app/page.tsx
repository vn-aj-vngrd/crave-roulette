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
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { LandingHeader } from "@/components/LandingHeader";
import { LandingFooter } from "@/components/LandingFooter";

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
      <ParticlesBackground />
      <LandingHeader />

      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative flex flex-col items-center justify-center pt-32 pb-20 px-4 text-center lg:pt-48 lg:pb-32">
          {/* Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto space-y-8 relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 backdrop-blur-sm text-sm font-medium text-muted-foreground mb-4">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>AI-Powered Dining Decisions</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]">
              Decide <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-purple-600">
                What to Eat
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stop the endless scrolling. Tell us your vibe, and let fate (and
              AI) decide your next meal in seconds.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              {loading ? (
                <Button
                  size="lg"
                  disabled
                  className="h-14 px-8 rounded-full text-lg"
                >
                  <MapPin className="mr-2 h-5 w-5 animate-bounce" />
                  Locating you...
                </Button>
              ) : error ? (
                <div className="text-destructive font-medium bg-destructive/10 px-6 py-3 rounded-full border border-destructive/20">
                  {error}
                </div>
              ) : (
                <Button
                  size="lg"
                  onClick={handleStart}
                  className="h-14 px-10 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105"
                >
                  Start Spinning
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              )}
            </div>
          </motion.div>
        </section>

        {/* Features / Hook Section */}
        <section className="py-20 px-4 bg-secondary/30 border-y border-border/50 backdrop-blur-sm">
          <div className="container mx-auto max-w-6xl">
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
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-background/50 border border-border/50 hover:border-primary/20 transition-colors"
                >
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
