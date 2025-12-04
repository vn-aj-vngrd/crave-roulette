import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface SpinHeaderProps {
  step: "location" | "vibe" | "loading" | "spin" | "result";
  onBack: () => void;
}

const STEPS = [
  { id: "location", label: "Location" },
  { id: "vibe", label: "Vibe" },
  { id: "spin", label: "Spin" },
  { id: "result", label: "Result" },
];

export function SpinHeader({ step, onBack }: SpinHeaderProps) {
  const currentStepIndex =
    STEPS.findIndex((s) => s.id === step) === -1
      ? STEPS.findIndex((s) => s.id === "spin") // map 'loading' to 'spin' visually or handle separately
      : STEPS.findIndex((s) => s.id === step);

  // Handle 'loading' state mapping to 'vibe' or 'spin' for visual continuity if needed
  // For now, let's map 'loading' to 'vibe' as it's the transition from vibe to spin
  const activeIndex = step === "loading" ? 1 : currentStepIndex;

  return (
    <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex flex-col items-center px-4 pt-6">
      <motion.div
        layout
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="border-border/40 bg-background/80 pointer-events-auto flex w-full max-w-3xl items-center justify-between rounded-full border p-2 shadow-lg ring-1 ring-black/5 backdrop-blur-xl dark:ring-white/10"
      >
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="hover:bg-secondary/80 h-10 w-10 shrink-0 rounded-full transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        {/* Progress Stepper */}
        <div className="no-scrollbar flex items-center space-x-2 overflow-x-auto px-4 md:space-x-4">
          {STEPS.map((s, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <div key={s.id} className="flex items-center">
                <div
                  className={cn(
                    "flex items-center justify-center rounded-full transition-all duration-300",
                    isActive
                      ? "bg-primary text-primary-foreground h-8 px-3"
                      : isCompleted
                        ? "bg-primary/20 text-primary h-8 w-8"
                        : "bg-secondary text-muted-foreground h-8 w-8",
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <span
                      className={cn("text-xs font-bold", isActive && "mr-2")}
                    >
                      {index + 1}
                    </span>
                  )}
                  {isActive && (
                    <span className="text-xs font-bold whitespace-nowrap">
                      {s.label}
                    </span>
                  )}
                </div>
                {index < STEPS.length - 1 && (
                  <div
                    className={cn(
                      "mx-2 h-[2px] w-4 rounded-full transition-colors duration-300 md:w-8",
                      index < activeIndex ? "bg-primary/50" : "bg-secondary",
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>

        <ThemeToggle />
      </motion.div>
    </div>
  );
}
