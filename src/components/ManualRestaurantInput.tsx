"use client";

import { useRef, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ManualRestaurantInputProps {
  onSubmit: (names: string[]) => void;
  onCancel: () => void;
}

export function ManualRestaurantInput({
  onSubmit,
  onCancel: _onCancel,
}: ManualRestaurantInputProps) {
  const [names, setNames] = useState<string[]>(["", "", ""]);
  const listRef = useRef<HTMLDivElement>(null);

  const handleAddRow = () => {
    if (names.length < 12) {
      setNames([...names, ""]);
      // Scroll to bottom after state update
      setTimeout(() => {
        if (listRef.current) {
          listRef.current.scrollTop = listRef.current.scrollHeight;
        }
      }, 100);
    }
  };

  const handleRemoveRow = (index: number) => {
    if (names.length > 2) {
      const newNames = [...names];
      newNames.splice(index, 1);
      setNames(newNames);
    }
  };

  const handleChange = (index: number, value: string) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validNames = names.filter((n) => n && n.trim().length > 0);
    if (validNames.length >= 2) {
      onSubmit(validNames);
    }
  };

  const canSubmit = names.filter((n) => n && n.trim().length > 0).length >= 2;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-md space-y-6"
    >
      <div className="text-center">
        <h2 className="text-2xl font-bold">Enter Restaurants</h2>
        <p className="text-muted-foreground">
          Added at least 2 options for the wheel.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div
          ref={listRef}
          className="max-h-[300px] space-y-3 overflow-y-auto p-1 pr-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence>
            {names.map((name, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2"
              >
                <div className="bg-secondary/50 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                  {index + 1}
                </div>
                <Input
                  placeholder={`Restaurant Name`}
                  value={name}
                  onChange={(e) => handleChange(index, e.target.value)}
                  className="bg-background/50 h-10 flex-1"
                  autoFocus={index === 0}
                />
                {names.length > 2 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => handleRemoveRow(index)}
                    className="text-muted-foreground hover:text-destructive h-10 w-10 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {names.length < 12 && (
          <Button
            type="button"
            variant="outline"
            onClick={handleAddRow}
            className="w-full border-dashed"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Another
          </Button>
        )}

        <div className="pt-4">
          <Button
            type="submit"
            disabled={!canSubmit}
            className="w-full"
            size="lg"
          >
            Let&apos;s Spin
          </Button>
        </div>
      </form>
    </motion.div>
  );
}
