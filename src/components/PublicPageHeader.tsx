import { PageDescription } from "./PageDescription";
import { PageTitle } from "./DashboardPage";
import type { ReactNode } from "react";

export function PublicPageHeader({
  title,
  description,
  align = "center",
}: {
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <header className="sr-public-header">
      <PageTitle align={align}>{title}</PageTitle>
      {description && <PageDescription align={align}>{description}</PageDescription>}
    </header>
  );
}
