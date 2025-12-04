"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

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
    <div className="pointer-events-none fixed top-6 right-0 left-0 z-50 flex justify-center px-4">
      <motion.div
        layout
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="border-border/40 bg-background/80 pointer-events-auto flex w-full max-w-2xl items-center justify-between rounded-full border p-2 shadow-lg ring-1 ring-black/5 backdrop-blur-xl dark:ring-white/10"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="hover:bg-secondary/80 h-10 w-10 rounded-full transition-colors"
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
              className="text-foreground absolute text-sm font-bold tracking-widest whitespace-nowrap uppercase"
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
