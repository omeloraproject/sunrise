import type { ReactNode } from "react";

export function PageDescription({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <p className="sr-page-description" data-align={align}>
      {children}
    </p>
  );
}
