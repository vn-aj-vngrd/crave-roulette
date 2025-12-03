"use client";

import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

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
    <Button
      size="lg"
      className="h-20 w-20 rounded-full text-xl font-bold shadow-lg transition-transform hover:scale-105 active:scale-95"
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? <Loader2 className="h-8 w-8 animate-spin" /> : label}
    </Button>
  );
}
