"use client";

import { HTMLMotionProps, motion } from "framer-motion";

import { cn } from "@/lib/utils";

interface ActionCardProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  isActive?: boolean;
  activeClassName?: string;
  hoverScale?: number;
  as?: "button" | "div";
}

export function ActionCard({
  className,
  isActive,
  activeClassName,
  hoverScale = 1.02,
  as = "button",
  children,
  onClick,
  disabled,
  ...props
}: ActionCardProps) {
  const Component = as === "button" ? motion.button : motion.div;

  const baseStyles =
    "group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border p-8 text-center shadow-sm transition-colors duration-200 outline-none select-none";

  const hoverStyles =
    as === "button" && !disabled ? "hover:shadow-md cursor-pointer" : "";

  const defaultStyles =
    "border-border/50 bg-background/60 hover:bg-background/80 hover:border-primary/30 backdrop-blur-sm";

  const activeStyles =
    "border-primary bg-primary/10 text-primary ring-primary shadow-primary/20 ring-2";

  const disabledStyles = disabled ? "cursor-not-allowed opacity-50" : "";

  // Combine styles
  // If isActive is provided, toggle between active and default
  // If isActive is undefined, use default (unless user overrides via className completely)
  const subtleStyles = isActive ? activeStyles : defaultStyles;

  const finalClassName = cn(
    baseStyles,
    subtleStyles,
    hoverStyles,
    disabledStyles,
    activeClassName && isActive ? activeClassName : "",
    className,
  );

  return (
    <Component
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onClick={!disabled && as === "button" ? (onClick as any) : undefined}
      disabled={disabled}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={
        !disabled && as === "button" ? { scale: hoverScale, y: -4 } : undefined
      }
      whileTap={!disabled && as === "button" ? { scale: 0.98 } : undefined}
      transition={{
        opacity: { duration: 0.3 },
        scale: { duration: 0.1 },
        y: { duration: 0.1 },
      }}
      className={finalClassName}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      {...(props as any)}
    >
      {children}
    </Component>
  );
}
