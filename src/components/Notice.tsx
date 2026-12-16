import type { ReactNode } from "react";
import { cn } from "../lib/cn";

const tones = {
  info: "border-[#BFE3FF] bg-primary-soft text-foreground",
  success: "border-emerald-200 bg-emerald-50 text-emerald-900",
  warning: "border-amber-200 bg-amber-50 text-amber-900",
  error: "border-destructive/30 bg-destructive/5 text-foreground",
} as const;

/** A message inside the page. */
export function Notice({ tone = "info", children }: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-lg border p-4 text-sm leading-relaxed", tones[tone])}>
      {children}
    </div>
  );
}

/** Classes for a link inside a sentence. */
export const textLink =
  "font-medium text-link underline underline-offset-2 hover:opacity-80";
