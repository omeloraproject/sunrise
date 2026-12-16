import type { ReactNode } from "react";
import { cn } from "../lib/cn";
import { textColor, typography } from "../typography";

/** Title row for work pages. `wrap` lets several actions drop below the title on phones. */
export function PageHeader({ title, actions, wrap = false }: {
  title: string;
  actions?: ReactNode;
  wrap?: boolean;
}) {
  return (
    <header className={cn("flex items-center justify-between", wrap ? "flex-wrap gap-3" : "gap-4")}>
      <h1 className={cn("min-w-0 break-words", typography.pageTitle, textColor.primary)}>
        {title}
      </h1>
      {actions}
    </header>
  );
}

const widths = {
  sm: "max-w-xl",
  md: "max-w-3xl",
  lg: "max-w-5xl",
} as const;

/** Page body for work pages: forms (sm, md) and tables (lg). */
export function ReviewPage({ children, width = "lg" }: {
  children: ReactNode;
  width?: keyof typeof widths;
}) {
  return (
    <div className={cn("mx-auto flex flex-col gap-5 px-6 py-8 sm:px-8 sm:py-10", widths[width])}>
      {children}
    </div>
  );
}
