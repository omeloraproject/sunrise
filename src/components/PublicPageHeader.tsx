import { PageDescription } from "./PageDescription";
import { PageTitle } from "./DashboardPage";
import type { ReactNode } from "react";

export function PublicPageHeader({
  title,
  description,
}: {
  title: string;
  description?: ReactNode;
}) {
  return (
    <header className="sr-public-header">
      <PageTitle align="center">{title}</PageTitle>
      {description && <PageDescription align="center">{description}</PageDescription>}
    </header>
  );
}
