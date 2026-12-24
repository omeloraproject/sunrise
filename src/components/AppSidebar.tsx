"use client";

import * as React from "react";
import { LogOut } from "lucide-react";
import { Button } from "./Button";
import { typography, textColor } from "../typography";
import { BRAND } from "../brand";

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
    <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col border-r border-border bg-background md:flex">
      <div className="flex items-center gap-3 px-6 pb-4 pt-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoUrl}
          alt={BRAND.name}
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

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 pt-2">
        {navItems.map((item) => {
          const active = isActive(item, pathname);
          return (
            <LinkTag
              key={item.path} aria-current={active ? "page" : undefined}
              href={item.path}
              className={`flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 text-left ${typography.body} font-medium transition-colors ${
                active
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <item.icon
                className="h-5 w-5 shrink-0"
              />
              {item.label}
            </LinkTag>
          );
        })}
      </nav>

      <div className="flex flex-col gap-2.5 border-t border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div aria-hidden="true" className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-link ${typography.status} text-primary-foreground`}>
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
          variant="ghost"
          size="sm"
          className="w-full"
          onClick={onSignOut}
        >
          Sign out
          <LogOut className="h-4 w-4" />
        </Button>
      </div>
    </aside>
  );
}


/** Phones have no sidebar, so this bar on top says where you are, who you're signed in as, and signs you out. */
export function MobileHeader({ appName, logoUrl, displayName, email, initials, onSignOut }: Omit<AppSidebarProps, keyof NavigationProps | "subtitle">) {
  const [open, setOpen] = React.useState(false);
  const menu = React.useRef<HTMLDivElement>(null);
  const button = React.useRef<HTMLButtonElement>(null);
  const id = React.useId();
  React.useEffect(() => {
    if (!open) return;
    const away = (e: Event) => { if (!menu.current?.contains(e.target as Node)) setOpen(false); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return (
    <div className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-background pl-5 pr-3 md:hidden">
      <div className="flex min-w-0 items-center gap-2.5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoUrl} alt={BRAND.name} className="h-8 w-8 rounded-lg object-cover" />
        <span className={`truncate ${typography.sectionTitle} ${textColor.primary}`}>{appName}</span>
      </div>
      <div ref={menu} className="relative">
        <button
          ref={button} type="button" aria-label={`Your account, ${displayName}`} aria-expanded={open} aria-controls={id}
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span aria-hidden="true" className={`flex h-8 w-8 items-center justify-center rounded-full bg-link ${typography.status} text-primary-foreground`}>{initials}</span>
        </button>
        <div id={id} hidden={!open} className="absolute right-0 top-full mt-1 w-64 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-border bg-background p-4 shadow-lg">
          <p className={`truncate ${typography.label} ${textColor.primary}`}>{displayName}</p>
          <p className={`truncate ${typography.helper} ${textColor.secondary}`}>{email}</p>
          <Button type="button" variant="outline" className="mt-4 w-full" onClick={onSignOut}>
            Sign out
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MobileNavigation({ pathname, navItems, link: LinkTag = "a" }: NavigationProps) {
  return (
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 flex max-w-full gap-1 overflow-x-auto border-t border-border bg-background px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 md:hidden">
      {navItems.map((item) => {
        const active = isActive(item, pathname);
        return <LinkTag key={item.path} aria-current={active ? "page" : undefined} href={item.path} className={`flex min-w-[4.5rem] flex-1 flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium ${active ? "bg-muted text-foreground" : "text-muted-foreground"}`}><item.icon className="h-5 w-5" />{item.label}</LinkTag>;
      })}
    </nav>
  );
}
