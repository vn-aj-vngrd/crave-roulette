"use client";

import { VIBE_OPTIONS, Vibe } from "@/types/vibe";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface VibeSelectorProps {
  selectedVibe: Vibe | null;
  onSelect: (vibe: Vibe) => void;
}

export function VibeSelector({ selectedVibe, onSelect }: VibeSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {VIBE_OPTIONS.map((vibe) => (
        <motion.div
          key={vibe.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Card
            className={cn(
              "cursor-pointer border-2 p-4 text-center transition-colors hover:border-primary/50",
              selectedVibe?.id === vibe.id
                ? "border-primary bg-primary/5"
                : "border-transparent bg-card shadow-sm",
            )}
            onClick={() => onSelect(vibe)}
          >
            <div className="mb-2 text-4xl">{vibe.emoji}</div>
            <h3 className="font-semibold">{vibe.label}</h3>
            <p className="text-xs text-muted-foreground">{vibe.description}</p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
