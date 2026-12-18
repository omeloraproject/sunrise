import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional label rendered above the field */
  label?: string;
  /** Helper / error text below the field */
  hint?: string;
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, type = "text", ...props }, ref) => {
    const inputId = id ?? props.name;

    return (
      <div className="sr-input-field flex w-full flex-col gap-1.5">
        {label ? (
          <label
            htmlFor={inputId}
            className="sr-input-label text-sm font-medium text-foreground"
          >
            {label}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(
            "flex h-11 w-full rounded-lg border bg-background px-3.5 py-2 text-sm text-foreground transition-colors",
            "placeholder:text-muted-foreground",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
            error ? "border-destructive" : "border-input",
            "sr-input",
            className
          )}
          aria-invalid={error || undefined}
          {...props}
        />
        {hint ? (
          <p
            className={cn(
              "text-sm",
              error ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {hint}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
