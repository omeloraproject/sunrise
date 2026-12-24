import { cn } from "../lib/cn";

export interface StepListProps {
  steps: string[];
  /** The step someone is on, counting from 1. */
  current: number;
  /** Lets people go back to a step they finished. Leave it out when they can't. */
  onStep?: (step: number) => void;
  className?: string;
}

/** 1, 2, 3 for a form with parts: what's done, where you are, what's left. A row on phones, a column beside the form on wide screens. */
export function StepList({ steps, current, onStep, className }: StepListProps) {
  return (
    <nav aria-label="Progress" className={cn("sr-steps", className)}>
      <ol>
        {steps.map((label, i) => {
          const n = i + 1, done = n < current;
          const inside = <><span className="sr-step-n" aria-hidden="true">{done ? "✓" : n}</span><span>{label}{done ? <span className="sr-only">, done</span> : null}</span></>;
          return (
            <li key={label} className={done ? "is-done" : n === current ? "is-current" : undefined} aria-current={n === current ? "step" : undefined}>
              {done && onStep ? <button type="button" onClick={() => onStep(n)}>{inside}</button> : <div>{inside}</div>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
