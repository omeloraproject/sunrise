"use client";

import * as React from "react";
import { LogOut } from "lucide-react";
import { Button } from "./Button";
import { typography, textColor } from "../typography";

export interface NavigationItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  exact?: boolean;
  aliases?: string[];
}

export interface NavigationProps {
  pathname: string;
  navItems: NavigationItem[];
  /** Your router's link, such as next/link. Without it every click reloads the page. */
  link?: React.ElementType;
}

export interface AppSidebarProps extends NavigationProps {
  appName: string;
  subtitle: string;
  logoUrl: string;
  displayName: string;
  email: string;
  initials: string;
  onSignOut: () => void;
}

function isActive(item: NavigationItem, pathname: string) {
  return pathname === item.path ||
    (item.aliases ?? []).includes(pathname) ||
    (!item.exact && pathname.startsWith(item.path + "/"));
}

export function AppSidebar({
  pathname, navItems, appName, subtitle, logoUrl,
  displayName, email, initials, onSignOut, link: LinkTag = "a"
}: AppSidebarProps) {
  return (
    <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 flex-col border-r border-border bg-background md:flex">
      <div className="flex items-center gap-3 px-6 pb-4 pt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt="Omelora"
          className="h-10 w-10 rounded-lg object-cover"
        />
        <div className="min-w-0">
          <span className={`block ${typography.sectionTitle} ${textColor.primary}`}>
            {appName}
          </span>
          <span className={`block ${typography.metadata} ${textColor.secondary}`}>
            {subtitle}
          </span>
        </div>
      </div>

      <div className="mx-4 mb-3 border-b border-border" />

      <nav className="flex flex-1 flex-col gap-1.5 px-4">
        {navItems.map((item) => {
          const active = isActive(item, pathname);
          return (
            <LinkTag
              key={item.path} aria-current={active ? "page" : undefined}
              href={item.path}
              className={`flex min-h-[48px] w-full items-center gap-3.5 rounded-xl px-4 text-left ${typography.body} font-medium transition-colors ${
                active
                  ? "text-link shadow-[inset_0_2px_4px_rgba(0,0,0,0.10),0_0_0_1px_rgba(0,0,0,0.08)]"
                  : "text-foreground hover:bg-muted"
              }`}
            >
              <item.icon
                className="h-5 w-5 shrink-0 text-link"
              />
              {item.label}
            </LinkTag>
          );
        })}
      </nav>

      <div className="flex flex-col gap-2.5 border-t border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary ${typography.status} text-primary-foreground`}>
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className={`truncate ${typography.label} ${textColor.primary}`}>
              {displayName}
            </p>
            <p className={`truncate ${typography.helper} ${textColor.secondary}`}>{email}</p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-center gap-2"
          onClick={onSignOut}
        >
          Sign out
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </aside>
  );
}


export function MobileNavigation({ pathname, navItems, link: LinkTag = "a" }: NavigationProps) {
  return (
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 flex max-w-full gap-1 overflow-x-auto border-t border-border bg-background px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] md:hidden">
      {navItems.map((item) => {
        const active = isActive(item, pathname);
        return <LinkTag key={item.path} aria-current={active ? "page" : undefined} href={item.path} className={`flex min-w-[4.5rem] flex-1 flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium ${active ? "text-link shadow-[inset_0_1px_3px_rgba(0,0,0,0.12),0_0_0_1px_rgba(0,0,0,0.08)]" : "text-foreground"}`}><item.icon className="h-5 w-5" />{item.label}</LinkTag>;
      })}
    </nav>
  );
}
