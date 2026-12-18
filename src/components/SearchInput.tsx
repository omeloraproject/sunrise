import * as React from "react";
import { cn } from "../lib/cn";

export interface SearchInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  "aria-label": string;
  variant?: "default" | "rounded";
}

/** The search box in every app. Its accessible name is required even without a visible label. */
export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <div className={cn("relative w-full", variant === "rounded" && "sr-rounded-search")}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground">
        <circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4 4" />
      </svg>
      <input {...props} ref={ref} type="search" className={cn("h-11 w-full rounded-lg border border-input bg-background pl-10 pr-3.5 text-sm text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-muted", className)} />
    </div>
  )
);
SearchInput.displayName = "SearchInput";
