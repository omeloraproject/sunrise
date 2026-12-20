import type { ReactNode } from "react";
import { Logo } from "./Logo";

export interface AppNavbarProps {
  appName: string;
  children?: ReactNode;
}

export function AppNavbar({ appName, children }: AppNavbarProps) {
  return (
    <header className="w-full bg-transparent">
      <div className={`mx-auto flex max-w-5xl items-center gap-4 px-6 py-5 ${children ? "justify-between" : "justify-center"}`}>
        <div className="flex items-center gap-4">
          <Logo />
          <span
            aria-hidden="true"
            className="h-6 w-px bg-border"
          />
          <span className="text-base font-medium text-foreground">
            {appName}
          </span>
        </div>
        {children}
      </div>
    </header>
  );
}
