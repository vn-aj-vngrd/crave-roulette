"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { StartButton } from "@/components/StartButton";

interface HeroSectionProps {
  loading: boolean;
  error: string | null;
  onStart: () => void;
}

export function HeroSection({ loading, error, onStart }: HeroSectionProps) {
  return (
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
          Stop the endless scrolling. Tell us your vibe, and let fate (and AI)
          decide your next meal in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <StartButton loading={loading} error={error} onClick={onStart} />
        </div>
      </motion.div>
    </section>
  );
}
