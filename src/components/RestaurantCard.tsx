"use client";

import { Restaurant } from "@/types/restaurant";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Navigation, Quote } from "lucide-react";
import { motion } from "framer-motion";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
      className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-xl"
    >
      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold leading-tight text-foreground tracking-tight">
              {restaurant.name}
            </h2>
            <p className="text-xs font-semibold text-primary uppercase tracking-wider mt-1">
              {restaurant.category}
            </p>
          </div>
          {restaurant.rating && (
            <div className="flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-bold text-foreground">
              <Star className="mr-1 h-3 w-3 fill-foreground text-foreground" />
              {restaurant.rating}
            </div>
          )}
        </div>

        <div className="mb-6 flex items-center space-x-2 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1 text-xs">{restaurant.address}</span>
          <span className="text-xs opacity-30">•</span>
          <span className="text-xs font-medium">
            {Math.round(restaurant.distance)}m
          </span>
        </div>

        {restaurant.vibeReasoning && (
          <div className="mb-6 relative rounded-xl bg-secondary/30 p-4 border border-border/50">
            <Quote className="absolute -left-2 -top-2 h-5 w-5 text-primary fill-current opacity-20" />
            <p className="text-xs italic leading-relaxed text-muted-foreground">
              {restaurant.vibeReasoning}
            </p>
          </div>
        )}

        <Button
          className="h-11 w-full rounded-lg bg-primary text-sm font-bold text-primary-foreground shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
          onClick={() =>
            window.open(
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name + " " + restaurant.address)}`,
              "_blank",
            )
          }
        >
          <Navigation className="mr-2 h-4 w-4" />
          Get Directions
        </Button>
      </div>
    </motion.div>
  );
}
