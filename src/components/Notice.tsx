import type { ReactNode } from "react";
import { cn } from "../lib/cn";

const tones = {
  info: "bg-primary-soft text-foreground",
  success: "bg-emerald-50 text-emerald-900",
  warning: "bg-amber-50 text-amber-900",
  error: "bg-destructive/5 text-foreground",
} as const;

/** A message inside the page. */
export function Notice({ tone = "info", children }: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cn("break-words rounded-xl px-4 py-3.5 text-base leading-relaxed", tones[tone])}>
      {children}
    </div>
  );
}

/** Classes for a link inside a sentence. */
export const textLink =
  "font-medium text-link underline underline-offset-2 hover:opacity-80";
