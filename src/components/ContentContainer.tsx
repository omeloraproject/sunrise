import type { ReactNode } from "react";

export function ContentContainer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`sr-content-container ${className}`}>
      {children}
    </div>
  );
}
