"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, Quote, Star } from "lucide-react";

import { Button } from "@/components/ui/button";

import { Restaurant } from "@/types/restaurant";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
      className="border-border bg-card relative w-full max-w-md overflow-hidden rounded-2xl border p-6 shadow-xl"
    >
      <div className="relative z-10">
        <div className="mb-5 flex items-start justify-between">
          <div>
            <h2 className="text-foreground text-xl leading-tight font-bold tracking-tight">
              {restaurant.name}
            </h2>
            <p className="text-primary mt-1 text-xs font-semibold tracking-wider uppercase">
              {restaurant.category}
            </p>
          </div>
          {restaurant.rating && (
            <div className="bg-secondary text-foreground flex items-center rounded-md px-2 py-1 text-xs font-bold">
              <Star className="fill-foreground text-foreground mr-1 h-3 w-3" />
              {restaurant.rating}
            </div>
          )}
        </div>

        <div className="text-muted-foreground mb-6 flex items-center space-x-2 text-sm">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1 text-xs">{restaurant.address}</span>
          <span className="text-xs opacity-30">•</span>
          <span className="text-xs font-medium">
            {Math.round(restaurant.distance)}m
          </span>
        </div>

        {restaurant.vibeReasoning && (
          <div className="bg-secondary/30 border-border/50 relative mb-6 rounded-xl border p-4">
            <Quote className="text-primary absolute -top-2 -left-2 h-5 w-5 fill-current opacity-20" />
            <p className="text-muted-foreground text-xs leading-relaxed italic">
              {restaurant.vibeReasoning}
            </p>
          </div>
        )}

        <Button
          className="bg-primary text-primary-foreground hover:bg-primary/90 h-11 w-full rounded-lg text-sm font-bold shadow-sm transition-all hover:shadow-md"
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
