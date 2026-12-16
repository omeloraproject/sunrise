import * as React from "react";
import { PageShell } from "./PageShell";
import { AppSidebar, MobileNavigation } from "./AppSidebar";
import type { AppSidebarProps } from "./AppSidebar";

export interface AppShellProps extends AppSidebarProps {
  children: React.ReactNode;
}

export function AppShell({ children, ...props }: AppShellProps) {
  return (
    <>
      <PageShell
        constrain={false}
        sidebar={<AppSidebar {...props} />}
        className="bg-background"
      >
        <div className="min-h-screen w-full bg-background pb-24 md:pb-0">
          {children}
        </div>
      </PageShell>
      <MobileNavigation
        pathname={props.pathname}
        navItems={props.navItems}
        link={props.link}
      />
    </>
  );
}
