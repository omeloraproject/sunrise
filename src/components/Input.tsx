import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Optional label above the field */
  label?: string;
  /** Helper or error text under the field */
  hint?: React.ReactNode;
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, hint, error, id, type = "text", ...props }, ref) => {
    const inputId = id ?? props.name;
    const hintId = hint && inputId ? `${inputId}-hint` : undefined;
    return (
      <div className="sr-input-field">
        {label ? <label htmlFor={inputId} className="sr-input-label">{label}</label> : null}
        <input ref={ref} id={inputId} type={type} className={cn("sr-input", className)} aria-invalid={error || undefined} aria-describedby={hintId} {...props} />
        {hint ? <p id={hintId} className={cn("sr-input-hint", error && "is-error")}>{hint}</p> : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export default Input;
