"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface SpinHeaderProps {
  step:
    | "location"
    | "selection-method"
    | "vibe"
    | "manual-input"
    | "loading"
    | "spin"
    | "result";
  onBack: () => void;
}

const TITLES = {
  location: "Location",
  "selection-method": "Method",
  "manual-input": "Custom List",
  vibe: "Choose Vibe",
  loading: "Curating",
  spin: "Spin",
  result: "Match Found",
};

export function SpinHeader({ step, onBack }: SpinHeaderProps) {
  const steps = ["location", "vibe", "spin", "result"];

  let currentStepIndex = 0;
  if (step === "location") currentStepIndex = 0;
  else if (
    step === "selection-method" ||
    step === "manual-input" ||
    step === "vibe"
  )
    currentStepIndex = 1;
  else if (step === "loading" || step === "spin") currentStepIndex = 2;
  else if (step === "result") currentStepIndex = 3;

  const showBack = step !== "location";

  return (
    <div className="pointer-events-none fixed top-6 right-0 left-0 z-50 flex justify-center px-4">
      <motion.div
        layout
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="border-border/40 bg-background/80 pointer-events-auto flex w-full max-w-2xl flex-col items-center justify-between rounded-3xl border p-2 shadow-lg ring-1 ring-black/5 backdrop-blur-xl dark:ring-white/10"
      >
        <div className="flex w-full items-center justify-between px-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={showBack ? onBack : undefined}
            className={cn(
              "h-10 w-10 rounded-full transition-colors",
              showBack
                ? "hover:bg-secondary/80"
                : "cursor-default opacity-0 hover:bg-transparent",
            )}
            disabled={!showBack}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div className="relative flex h-10 w-40 items-center justify-center px-4">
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
        </div>

        {/* Minimalist Progress Bar */}
        <div className="mt-2 flex w-full gap-1 px-4 pb-1">
          {steps.map((s, index) => (
            <div
              key={s}
              className={cn(
                "h-1 flex-1 rounded-full transition-all duration-500",
                index <= currentStepIndex ? "bg-primary" : "bg-primary/20",
              )}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
