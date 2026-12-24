"use client";

import { cn } from "../lib/cn";

export type SegmentOption = { value: string; label: string };

/** A row of choices, used to filter lists. The chosen one is outlined. Scrolls sideways on phones. */
export function SegmentedControl({ options, value, onValueChange, className, variant = "default" }: {
  options: readonly SegmentOption[];
  value?: string;
  onValueChange: (value: string) => void;
  className?: string;
  variant?: "default" | "pill";
}) {
  return (
    <div className={cn("flex max-w-full gap-1 overflow-x-auto p-0.5", className, variant === "pill" && "sr-pill-filters")}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onValueChange(option.value)}
          className={variant === "pill"
            // sunrise.css draws pills. Utilities for color or shape here can win over it and hide the selected label.
            ? "shrink-0 whitespace-nowrap transition-colors"
            : cn(
                "h-10 shrink-0 whitespace-nowrap rounded-lg border px-3.5 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                value === option.value
                  ? "border-input bg-background text-link shadow-[inset_0_1px_3px_rgba(0,0,0,0.10)]"
                  : "border-transparent text-foreground hover:bg-muted"
              )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
