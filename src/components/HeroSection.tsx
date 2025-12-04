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
    <section className="relative flex flex-col items-center justify-center px-4 pt-32 pb-20 text-center lg:pt-48 lg:pb-32">
      {/* Background Glows */}
      <div className="bg-primary/5 pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 mx-auto max-w-4xl space-y-8"
      >
        <div className="bg-secondary/50 border-border/50 text-muted-foreground mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-sm">
          <Sparkles className="text-primary h-4 w-4" />
          <span>AI-Powered Dining Decisions</span>
        </div>

        <h1 className="text-6xl leading-[0.9] font-black tracking-tighter md:text-8xl">
          Decide <br />
          <span className="from-primary bg-linear-to-r to-orange-500 bg-clip-text text-transparent">
            What to Eat
          </span>
        </h1>

        <p className="text-muted-foreground mx-auto max-w-2xl text-xl leading-relaxed md:text-2xl">
          Stop the endless scrolling. Tell us your vibe, and let fate (and AI)
          decide your next meal in seconds.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row">
          <StartButton loading={loading} error={error} onClick={onStart} />
        </div>
      </motion.div>
    </section>
  );
}
