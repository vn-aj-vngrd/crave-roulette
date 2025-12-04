"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  delay = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="group border-border/50 bg-background/50 hover:border-primary/50 hover:bg-background/80 relative overflow-hidden rounded-3xl border p-8 backdrop-blur-sm transition-colors hover:shadow-lg"
    >
      <div className="bg-primary/5 group-hover:bg-primary/10 absolute -top-10 -right-10 h-32 w-32 rounded-full blur-3xl transition-all" />

      <div className="bg-primary/10 text-primary group-hover:bg-primary/20 mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110">
        <Icon className="h-7 w-7" />
      </div>

      <h3 className="text-foreground mb-3 text-xl font-bold tracking-tight">
        {title}
      </h3>

      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}
