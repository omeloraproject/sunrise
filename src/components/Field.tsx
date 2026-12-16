import * as React from "react";
import { cn } from "../lib/cn";

const control =
  "w-full rounded-lg border border-input bg-background text-sm text-foreground transition-colors " +
  "placeholder:text-muted-foreground " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring " +
  "disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground";

function Labelled({ id, label, hint, children }: {
  id?: string;
  label?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      {label ? <label htmlFor={id} className="text-sm font-medium text-foreground">{label}</label> : null}
      {children}
      {hint ? <p className="text-sm text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
}

/** Dropdown that matches Input. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, id, className, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <Labelled id={fieldId} label={label} hint={hint}>
        <select ref={ref} id={fieldId} className={cn(control, "h-11 px-3", className)} {...props} />
      </Labelled>
    );
  }
);
Select.displayName = "Select";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
}

/** Multi-line text field that matches Input. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, id, className, rows = 4, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <Labelled id={fieldId} label={label} hint={hint}>
        <textarea ref={ref} id={fieldId} rows={rows} className={cn(control, "px-3 py-2", className)} {...props} />
      </Labelled>
    );
  }
);
Textarea.displayName = "Textarea";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  children: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ children, className, ...props }, ref) => (
    <label className={cn("flex items-start gap-3 text-sm leading-relaxed text-foreground", className)}>
      <input ref={ref} type="checkbox" className="mt-1 accent-primary" {...props} />
      <span>{children}</span>
    </label>
  )
);
Checkbox.displayName = "Checkbox";
