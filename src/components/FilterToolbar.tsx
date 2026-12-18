import type { ReactNode } from "react";

export function FilterToolbar({
  children,
  count,
}: {
  children: ReactNode;
  count?: ReactNode;
}) {
  return (
    <div className="sr-filter-toolbar">
      {children}
      {count != null && (
        <span className="sr-filter-count">{count}</span>
      )}
    </div>
  );
}
