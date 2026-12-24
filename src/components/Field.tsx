import * as React from "react";
import { cn } from "../lib/cn";

type FieldText = { label?: string; hint?: React.ReactNode; error?: boolean };

function Labelled({ id, label, hint, error, children }: FieldText & { id?: string; children: React.ReactNode }) {
  return (
    <div className="sr-input-field">
      {label ? <label htmlFor={id} className="sr-input-label">{label}</label> : null}
      {children}
      {hint ? <p id={id ? `${id}-hint` : undefined} className={cn("sr-input-hint", error && "is-error")}>{hint}</p> : null}
    </div>
  );
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement>, FieldText {}

/** Dropdown that matches Input. */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, id, className, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <Labelled id={fieldId} label={label} hint={hint} error={error}>
        <select ref={ref} id={fieldId} className={cn("sr-select", className)} aria-invalid={error || undefined} aria-describedby={hint && fieldId ? `${fieldId}-hint` : undefined} {...props} />
      </Labelled>
    );
  }
);
Select.displayName = "Select";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement>, FieldText {}

/** Multi-line text field that matches Input. */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, id, className, rows = 4, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <Labelled id={fieldId} label={label} hint={hint} error={error}>
        <textarea ref={ref} id={fieldId} rows={rows} className={cn("sr-textarea", className)} aria-invalid={error || undefined} aria-describedby={hint && fieldId ? `${fieldId}-hint` : undefined} {...props} />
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
    <label className={cn("flex items-start gap-3 text-base leading-relaxed text-foreground", className)}>
      <input ref={ref} type="checkbox" className="mt-1 h-[18px] w-[18px] shrink-0 accent-primary" {...props} />
      <span>{children}</span>
    </label>
  )
);
Checkbox.displayName = "Checkbox";

export interface ChoiceProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  children: React.ReactNode;
  hint?: React.ReactNode;
  /** Pick several */
  multiple?: boolean;
}

/** One answer in a question. The whole box is the target. */
export function Choice({ children, hint, multiple = false, className, ...props }: ChoiceProps) {
  return (
    <label className={cn("sr-choice", className)}>
      <input type={multiple ? "checkbox" : "radio"} {...props} />
      <span>{children}{hint ? <small>{hint}</small> : null}</span>
    </label>
  );
}

/** A question with a group of Choice answers. */
export function ChoiceGroup({ legend, hint, columns = 1, children }: {
  legend: string;
  hint?: React.ReactNode;
  columns?: 1 | 2 | 3;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="sr-input-label mb-2">{legend}</legend>
      {hint ? <p className="sr-input-hint -mt-1 mb-3">{hint}</p> : null}
      <div className={cn("grid gap-2.5", columns === 2 && "sm:grid-cols-2", columns === 3 && "sm:grid-cols-3")}>{children}</div>
    </fieldset>
  );
}
