"use client";

import { motion } from "framer-motion";
import { Github, Utensils } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";

export function LandingHeader() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-background/50 border-border/40 fixed top-0 right-0 left-0 z-50 flex items-center justify-between border-b px-6 py-4 backdrop-blur-md"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 text-primary flex h-8 w-8 items-center justify-center rounded-lg">
            <Utensils className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Crave Roulette
          </span>
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            className="hidden sm:flex"
            onClick={() => window.open("https://github.com", "_blank")}
          >
            <Github className="mr-2 h-4 w-4" />
            Star on GitHub
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
