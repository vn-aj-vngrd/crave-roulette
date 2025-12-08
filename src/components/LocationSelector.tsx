"use client";

import { useState } from "react";

import { motion } from "framer-motion";
import { Loader2, MapPin, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { cn } from "@/lib/utils";

import { useGeolocation } from "@/hooks/useGeolocation";

import { geocodeLocation, reverseGeocode } from "@/app/actions";

interface LocationSelectorProps {
  onSelect: (location: { lat: number; lng: number; label: string }) => void;
}

export function LocationSelector({ onSelect }: LocationSelectorProps) {
  const { lat, lng, error: geoError, loading: geoLoading } = useGeolocation();
  const [customLocation, setCustomLocation] = useState("");
  const [isGeocoding, setIsGeocoding] = useState(false);
  const [geocodeError, setGeocodeError] = useState<string | null>(null);

  const handleCurrentLocation = async () => {
    if (lat && lng) {
      setIsGeocoding(true);
      try {
        const result = await reverseGeocode(lat, lng);
        if (result) {
          onSelect(result);
        } else {
          // Fallback if reverse geocoding fails
          onSelect({ lat, lng, label: "Current Location" });
        }
      } catch (error) {
        console.error(error);
        // Fallback on error
        onSelect({ lat, lng, label: "Current Location" });
      } finally {
        setIsGeocoding(false);
      }
    }
  };

  const handleCustomLocationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customLocation.trim()) return;

    setIsGeocoding(true);
    setGeocodeError(null);

    try {
      const result = await geocodeLocation(customLocation);
      if (result) {
        onSelect(result);
      } else {
        setGeocodeError("Could not find that location. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setGeocodeError("An error occurred. Please try again.");
    } finally {
      setIsGeocoding(false);
    }
  };

  return (
    <div className="grid w-full max-w-2xl gap-6 md:grid-cols-2">
      {/* Current Location Card */}
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCurrentLocation}
        disabled={geoLoading || !!geoError || isGeocoding}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border p-8 text-center shadow-sm transition-all duration-300 hover:shadow-md",
          "border-primary/20 bg-primary/5 hover:bg-primary/10 hover:border-primary/50",
          (geoLoading || !!geoError || isGeocoding) &&
            "cursor-not-allowed opacity-50",
        )}
      >
        <div className="bg-primary/20 text-primary mb-6 flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110">
          {geoLoading ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <MapPin className="h-8 w-8" />
          )}
        </div>

        <h3 className="group-hover:text-primary mb-2 text-lg font-bold tracking-wide uppercase transition-colors">
          Current Location
        </h3>

        <p className="text-muted-foreground text-sm font-medium">
          {geoError ? "Location unavailable" : "Use your GPS position"}
        </p>
      </motion.button>

      {/* Custom Location Card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="border-border/50 bg-background/60 relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border p-8 text-center shadow-sm backdrop-blur-sm"
      >
        <div className="bg-secondary/50 text-foreground mb-6 flex h-16 w-16 items-center justify-center rounded-full transition-transform duration-300">
          <Search className="h-8 w-8" />
        </div>

        <h3 className="mb-6 text-lg font-bold tracking-wide uppercase">
          Custom Location
        </h3>

        <form
          onSubmit={handleCustomLocationSubmit}
          className="w-full space-y-4"
        >
          <div className="relative">
            <Input
              type="text"
              placeholder="City, Zip, or Address"
              value={customLocation}
              onChange={(e) => setCustomLocation(e.target.value)}
              className="bg-background/50 h-11 text-center"
            />
          </div>

          <Button
            type="submit"
            disabled={isGeocoding || !customLocation.trim()}
            className="w-full"
            size="lg"
          >
            {isGeocoding ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Searching...
              </>
            ) : (
              "Set Location"
            )}
          </Button>

          {geocodeError && (
            <p className="text-destructive animate-pulse text-xs font-medium">
              {geocodeError}
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
