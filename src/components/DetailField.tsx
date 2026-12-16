import type { ReactNode } from "react";

export type DetailFieldProps = {
  label: string;
  value?: string | number | null;
  emphasize?: boolean;
  children?: ReactNode;
};

/** A grey label with its value below, for dialogs and detail pages. */
export function DetailField({
  label,
  value,
  emphasize = false,
  children,
}: DetailFieldProps) {
  return (
    <div>
      <p className="mb-1 text-sm text-muted-foreground">
        {label}
      </p>
      {children ?? (
        <p
          className={
            emphasize
              ? "text-lg font-bold text-foreground"
              : "text-sm font-medium text-foreground"
          }
        >
          {value === null || value === undefined || value === "" ? "—" : value}
        </p>
      )}
    </div>
  );
}
