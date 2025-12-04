"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface SpinButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
}

export function SpinButton({
  onClick,
  disabled,
  loading,
  label = "SPIN",
}: SpinButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button
        size="lg"
        className={cn(
          "bg-primary text-primary-foreground hover:bg-primary/90 h-12 min-w-[160px] overflow-hidden rounded-full text-sm font-bold tracking-[0.2em] uppercase shadow-md transition-all hover:shadow-lg",
          disabled && "cursor-not-allowed opacity-50",
        )}
        onClick={onClick}
        disabled={disabled || loading}
      >
        <AnimatePresence mode="wait" initial={false}>
          {loading ? (
            <motion.div
              key="loading"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin" />
              <span className="animate-pulse">SPINNING...</span>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              <span>{label}</span>
              <Sparkles className="h-3 w-3 opacity-70" />
            </motion.div>
          )}
        </AnimatePresence>
      </Button>
    </motion.div>
  );
}
