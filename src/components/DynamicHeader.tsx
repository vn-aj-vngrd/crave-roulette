"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

import { ThemeToggle } from "@/components/ThemeToggle";

interface DynamicHeaderProps {
  step: "vibe" | "loading" | "spin" | "result";
  onBack: () => void;
}

const TITLES = {
  vibe: "Choose Vibe",
  loading: "Curating",
  spin: "Spin",
  result: "Match Found",
};

export function DynamicHeader({ step, onBack }: DynamicHeaderProps) {
  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.div
        layout
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="pointer-events-auto flex w-full max-w-2xl items-center justify-between rounded-full border border-border/40 bg-background/80 p-2 shadow-lg backdrop-blur-xl ring-1 ring-black/5 dark:ring-white/10"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="h-10 w-10 rounded-full hover:bg-secondary/80 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="relative flex h-10 items-center justify-center overflow-hidden px-4">
          <AnimatePresence mode="wait">
            <motion.span
              key={step}
              initial={{ y: 20, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -20, opacity: 0, filter: "blur(4px)" }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute text-sm font-bold tracking-widest uppercase text-foreground whitespace-nowrap"
            >
              {TITLES[step]}
            </motion.span>
          </AnimatePresence>
        </div>

        <ThemeToggle />
      </motion.div>
    </div>
  );
}
