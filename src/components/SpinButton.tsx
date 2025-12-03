"use client";

import { Button } from "@/components/ui/button";
import { Loader2, Sparkles } from "lucide-react";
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
    <div className="relative group">
      {/* Glow effect */}
      <div className="absolute -inset-4 rounded-full bg-primary/20 opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100" />

      <Button
        size="lg"
        className={cn(
          "relative h-20 w-20 rounded-full bg-primary text-primary-foreground text-lg font-bold tracking-widest shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95",
          disabled && "opacity-50 cursor-not-allowed",
        )}
        onClick={onClick}
        disabled={disabled || loading}
      >
        {loading ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <span className="flex flex-col items-center">
            {label}
            <Sparkles className="h-3 w-3 mt-0.5 opacity-50" />
          </span>
        )}
      </Button>
    </div>
  );
}
