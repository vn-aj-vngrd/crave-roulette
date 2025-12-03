"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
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
          "h-14 px-8 rounded-full text-lg cursor-not-allowed",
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
      <div className="text-destructive font-medium bg-destructive/10 px-6 py-3 rounded-full border border-destructive/20">
        {error}
      </div>
    );
  }

  return (
    <Button
      size="lg"
      onClick={onClick}
      className={cn(
        "h-14 px-10 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105",
        className,
      )}
    >
      Start Spinning
      <ArrowRight className="ml-2 h-5 w-5" />
    </Button>
  );
}
