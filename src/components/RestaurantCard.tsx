"use client";

import { Restaurant } from "@/types/restaurant";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Navigation } from "lucide-react";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Card className="w-full max-w-md overflow-hidden shadow-lg">
      <CardHeader className="bg-primary/5 pb-4">
        <CardTitle className="flex items-center justify-between text-xl">
          <span>{restaurant.name}</span>
          {restaurant.rating && (
            <div className="flex items-center text-sm font-normal text-muted-foreground">
              <Star className="mr-1 h-4 w-4 fill-yellow-400 text-yellow-400" />
              {restaurant.rating}
            </div>
          )}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{restaurant.category}</p>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="mb-4 flex items-start space-x-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="text-sm">{restaurant.address}</span>
        </div>

        {restaurant.vibeReasoning && (
          <div className="rounded-md bg-secondary p-3 text-sm italic text-secondary-foreground">
            "{restaurant.vibeReasoning}"
          </div>
        )}

        <div className="mt-4 text-xs text-muted-foreground">
          {Math.round(restaurant.distance)}m away
        </div>
      </CardContent>
      <CardFooter>
        <Button
          className="w-full"
          onClick={() =>
            window.open(
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.name + " " + restaurant.address)}`,
              "_blank",
            )
          }
        >
          <Navigation className="mr-2 h-4 w-4" />
          View on Map
        </Button>
      </CardFooter>
    </Card>
  );
}
