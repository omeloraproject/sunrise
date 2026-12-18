import * as React from "react";
import { Card, CardContent } from "./Card";
import { typography, textColor } from "../typography";
import { cn } from "../lib/cn";

const widths = {
  sm: "max-w-xl gap-8",
  md: "max-w-2xl gap-8",
  lg: "max-w-4xl gap-6",
} as const;

/** Page body for home pages and lists of cards. */
export function DashboardPage({
  children,
  width = "md",
  className,
}: {
  children: React.ReactNode;
  width?: keyof typeof widths;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto flex flex-col px-6 py-10 sm:px-10 sm:py-14", widths[width], className)}>
      {children}
    </div>
  );
}

export function PageTitle({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <h1
      className="sr-page-title"
      data-align={align}
    >
      {children}
    </h1>
  );
}

/** Big page title, an optional line under it, and actions on the right. */
export function DashboardHeader({ title, description, actions }: {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <header className={cn("flex justify-between gap-4", description ? "flex-wrap items-start" : "items-center")}>
      <div>
        <PageTitle>{title}</PageTitle>
        {description ? <p className={cn("mt-2", typography.body, textColor.secondary)}>{description}</p> : null}
      </div>
      {actions}
    </header>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className={cn(typography.sectionTitle, textColor.primary)}>{children}</h2>;
}

/** Heading above a group of cards. */
export function SectionLabel({ children, className }: {
  children: React.ReactNode;
  className?: string;
}) {
  return <h3 className={cn(typography.cardTitle, textColor.primary, className)}>{children}</h3>;
}

export function SectionCard({ children, className }: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card variant="outline" className={className}>
      <CardContent className="p-0">{children}</CardContent>
    </Card>
  );
}

/** Card with an icon and title on top. `iconClassName` sets the circle's color. */
export function SummaryCard({ title, icon, iconClassName = "bg-primary", children }: {
  title: React.ReactNode;
  icon?: React.ReactNode;
  iconClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <SectionCard>
      <div className="mb-4 flex items-center gap-3">
        {icon ? (
          <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-primary-foreground", iconClassName)}>
            {icon}
          </div>
        ) : null}
        <SectionTitle>{title}</SectionTitle>
      </div>
      {children}
    </SectionCard>
  );
}

/** Lines of text for a SummaryCard. Put the numbers in <strong>. */
export function SummaryLines({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-2 text-base font-medium text-muted-foreground [&_strong]:text-foreground">
      {children}
    </div>
  );
}

export interface LinkCardProps {
  href: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  /** Color of the icon circle, such as "bg-primary text-white". Light blue by default. */
  iconClassName?: string;
  /** Opens in a new tab and shows the arrow icon. */
  external?: boolean;
  /** Your router's link, such as next/link. */
  link?: React.ElementType;
}

/** A whole card that is one link: icon, title, and a line under it. */
export function LinkCard({
  href,
  title,
  description,
  icon,
  iconClassName = "bg-primary-soft text-link",
  external = false,
  link: LinkTag = "a",
}: LinkCardProps) {
  return (
    <LinkTag
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-5 rounded-xl border border-border bg-background p-5 shadow-sm transition-[border-color,background-color] hover:border-input hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-6"
    >
      {icon ? (
        <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-full", iconClassName)}>
          {icon}
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className={cn(typography.cardTitle, textColor.primary)}>{title}</p>
        {description ? <p className={cn("mt-0.5", typography.metadata, textColor.secondary)}>{description}</p> : null}
      </div>
      {external ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1">
          <path d="M15 3h6v6" /><path d="M10 14 21 3" /><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      ) : null}
    </LinkTag>
  );
}

/** One number with its label. */
export function StatCard({ label, value, hint }: {
  label: string;
  value: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-5">
      <p className={cn(typography.metadata, textColor.secondary)}>{label}</p>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">{value}</p>
      {hint ? <p className={cn("mt-2", typography.helper, textColor.secondary)}>{hint}</p> : null}
    </div>
  );
}

export function ProgressBar({ value, max, label }: {
  value: number;
  max: number;
  /** Read by screen readers, such as "$75 of $200 raised". */
  label: string;
}) {
  const percent = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(percent)} className="h-2 w-full overflow-hidden rounded-full bg-muted">
      <div className="h-full rounded-full bg-primary" style={{ width: `${percent}%` }} />
    </div>
  );
}
