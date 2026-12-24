import type { ReactNode } from "react";
import { cn } from "../lib/cn";

/** Hide a column below a screen size. Use the same value on the header and its cells. */
export type HideBelow = "sm" | "md" | "lg";

const hidden: Record<HideBelow, string> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
};

export type DataHeader = ReactNode | { label: ReactNode; hideBelow?: HideBelow };

function isColumn(header: DataHeader): header is { label: ReactNode; hideBelow?: HideBelow } {
  return typeof header === "object" && header !== null && "label" in header;
}

/** `plain` drops the outline, for a table that already sits in a card. */
export function DataTable({ headers, children, plain = false }: {
  headers: DataHeader[];
  children: ReactNode;
  plain?: boolean;
}) {
  return (
    <div className={cn("overflow-x-auto", !plain && "border-t border-border")}>
      <table className="w-full text-[0.9375rem]">
        <thead>
          <tr className="border-b border-border text-left">
            {headers.map((header, index) => {
              const column = isColumn(header) ? header : { label: header, hideBelow: undefined };
              return (
                <th
                  key={index}
                  scope="col"
                  className={cn(column.hideBelow && hidden[column.hideBelow], "py-3 pr-4 font-medium text-muted-foreground")}
                >
                  {column.label}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function DataRow({ children }: { children: ReactNode }) {
  return (
    <tr className="border-b border-border transition-colors last:border-0 hover:bg-muted">
      {children}
    </tr>
  );
}

export function DataCell({ children, muted = false, hideBelow, className }: {
  children: ReactNode;
  muted?: boolean;
  hideBelow?: HideBelow;
  className?: string;
}) {
  return (
    <td
      className={cn(
        hideBelow && hidden[hideBelow],
        "py-3.5 pr-4 align-top",
        muted ? "text-muted-foreground" : "text-foreground",
        className
      )}
    >
      {children}
    </td>
  );
}

/** Shown while a table loads. */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3 rounded-lg border border-border p-4">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="h-12 animate-pulse rounded-md bg-muted" />
      ))}
    </div>
  );
}

/** Shown in place of a table with no rows. */
export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="py-8 text-center text-muted-foreground">{children}</p>;
}
