import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
  children,
}: {
  title?: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="sr-empty-state">
      {title && <h3>{title}</h3>}
      {description && <p>{description}</p>}
      {children}
      {action}
    </div>
  );
}
