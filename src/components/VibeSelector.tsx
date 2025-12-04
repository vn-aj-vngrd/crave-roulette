"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

import { VIBE_OPTIONS, Vibe } from "@/types/vibe";

interface VibeSelectorProps {
  selectedVibe: Vibe | null;
  onSelect: (vibe: Vibe) => void;
}

export function VibeSelector({ selectedVibe, onSelect }: VibeSelectorProps) {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 gap-6 sm:grid-cols-3">
      {VIBE_OPTIONS.map((vibe, index) => (
        <motion.button
          key={vibe.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            opacity: { delay: index * 0.03, duration: 0.4 },
            layout: { duration: 0.2 },
            scale: { duration: 0.1 }, // Instant hover
            y: { duration: 0.1 }, // Instant hover
          }}
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(vibe)}
          className={cn(
            "group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border p-6 text-center shadow-sm transition-all duration-300 hover:shadow-md",
            selectedVibe?.id === vibe.id
              ? "border-primary bg-primary/10 text-primary ring-primary shadow-primary/20 ring-2"
              : "border-border/50 bg-background/60 hover:bg-background/80 hover:border-primary/30 backdrop-blur-sm",
          )}
        >
          <div
            className={cn(
              "mb-4 flex h-16 w-16 items-center justify-center rounded-full text-4xl transition-all duration-300 group-hover:scale-110",
              selectedVibe?.id === vibe.id
                ? "bg-primary/20"
                : "bg-secondary/50 group-hover:bg-primary/10",
            )}
          >
            <span className="grayscale-0 filter">{vibe.emoji}</span>
          </div>

          <h3 className="group-hover:text-primary mb-2 text-sm font-bold tracking-wide uppercase transition-colors">
            {vibe.label}
          </h3>

          <p className="text-muted-foreground line-clamp-2 text-xs leading-relaxed font-medium">
            {vibe.description}
          </p>
        </motion.button>
      ))}
    </div>
  );
}
