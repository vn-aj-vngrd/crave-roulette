"use client";

import { ArrowRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";

interface StartButtonProps {
  onClick?: () => void;
  loading?: boolean;
  error?: string | null;
  className?: string;
}

export function StartButton({
  onClick,
  loading,
  error,
  className,
}: StartButtonProps) {
  if (loading) {
    return (
      <Button
        size="lg"
        disabled
        className={cn(
          "h-14 cursor-not-allowed rounded-full px-8 text-lg",
          className,
        )}
      >
        <MapPin className="mr-2 h-5 w-5 animate-bounce" />
        Locating you...
      </Button>
    );
  }

  if (error) {
    return (
      <div className="text-destructive bg-destructive/10 border-destructive/20 rounded-full border px-6 py-3 font-medium">
        {error}
      </div>
    );
  }

  return (
    <Button
      size="lg"
      onClick={onClick}
      className={cn(
        "bg-primary hover:bg-primary/90 shadow-primary/25 hover:shadow-primary/40 h-14 rounded-full px-10 text-lg font-bold shadow-lg transition-all hover:scale-105",
        className,
      )}
    >
      Start Spinning
      <ArrowRight className="ml-2 h-5 w-5" />
    </Button>
  );
}
