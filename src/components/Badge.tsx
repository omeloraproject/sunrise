import * as React from "react";
import { cn } from "../lib/cn";

export type BadgeVariant = "default" | "primary" | "secondary" | "success" | "warning" | "destructive" | "outline";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "sm", ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(
          "sr-badge",
          `sr-badge--${variant}`,
          `sr-badge--${size}`,
          className
        )}
        {...props}
      />
    );
  }
);

Badge.displayName = "Badge";

export default Badge;
