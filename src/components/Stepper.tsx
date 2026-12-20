import * as React from "react";

export type StepperProps = {
  steps: readonly string[];
  current: number;
  className?: string;
};

export function Stepper({
  steps,
  current,
  className = "",
}: StepperProps) {
  return (
    <ol
      aria-label="Progress"
      className={`flex w-full items-start ${className}`}
    >
      {steps.map((label, index) => {
        const completed = index < current;
        const active = index === current;

        return (
          <li
            key={label}
            aria-current={active ? "step" : undefined}
            className="relative flex min-w-0 flex-1 flex-col items-center gap-2 text-center"
          >
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute left-1/2 top-4 h-px w-full ${
                  completed ? "bg-link" : "bg-border"
                }`}
              />
            )}

            <span
              aria-hidden="true"
              className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium ${
                completed || active
                  ? "border-link bg-link text-white"
                  : "border-border bg-background text-muted-foreground"
              }`}
            >
              {completed ? "✓" : index + 1}
            </span>

            <span
              className={`text-xs sm:text-sm ${
                active
                  ? "font-semibold text-foreground"
                  : completed
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
              }`}
            >
              {label}
            </span>

            {completed && (
              <span className="sr-only">Completed</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
