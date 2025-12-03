"use client";

import { VIBE_OPTIONS, Vibe } from "@/types/vibe";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface VibeSelectorProps {
  selectedVibe: Vibe | null;
  onSelect: (vibe: Vibe) => void;
}

export function VibeSelector({ selectedVibe, onSelect }: VibeSelectorProps) {
  return (
    <div className="grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
      {VIBE_OPTIONS.map((vibe, index) => (
        <motion.button
          key={vibe.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03, duration: 0.4 }}
          whileHover={{ scale: 1.02, backgroundColor: "var(--secondary)" }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(vibe)}
          className={cn(
            "group relative flex flex-col items-center justify-center overflow-hidden rounded-xl border p-4 text-center transition-all duration-200",
            selectedVibe?.id === vibe.id
              ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
              : "border-border bg-card text-foreground hover:border-primary/30",
          )}
        >
          <span className="mb-3 text-4xl filter grayscale transition-all duration-300 group-hover:grayscale-0 group-hover:scale-110">
            {vibe.emoji}
          </span>

          <h3 className="mb-1 text-sm font-bold tracking-wide uppercase">
            {vibe.label}
          </h3>

          <p className="text-[10px] font-medium text-muted-foreground line-clamp-2 px-2">
            {vibe.description}
          </p>
        </motion.button>
      ))}
    </div>
  );
}
