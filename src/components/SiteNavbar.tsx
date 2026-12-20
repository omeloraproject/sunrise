"use client";

import * as React from "react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "./Logo";

/*
 * The bar along the top of omelora.org, for any public Omelora site. Styles come with sunrise.css.
 * Server components can't read the constants below (this is a client file), so pass plain objects as props,
 * such as cta={{ label: "Donate", href: "..." }}.
 */

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink | { label: string; items: NavLink[] };

const HOME = "https://www.omelora.org";

/** The pages on omelora.org. */
export const OMELORA_NAV: NavItem[] = [
  {
    label: "About",
    items: [
      { label: "Why We Exist", href: `${HOME}/about` },
      { label: "Leadership", href: `${HOME}/team` },
    ],
  },
  { label: "Activities", href: `${HOME}/activities` },
  { label: "Projects", href: `${HOME}/projects` },
  { label: "Teams", href: `${HOME}/teams` },
  { label: "Volunteer", href: `${HOME}/volunteer` },
];

/** Bridge is for volunteers. Fundraise is for clubs. */
export const OMELORA_SIGN_IN: NavLink[] = [
  { label: "Club login", href: "https://fundraise.omelora.org/signin" },
  { label: "Volunteer login", href: "https://bridge.omelora.org" },
];
export const OMELORA_DONATE: NavLink = { label: "Donate", href: "https://givebutter.com/kfk2025" };

const SOCIALS: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    href: "https://instagram.com/omeloraproject",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/omelora",
    icon: (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

type Props = {
  items?: NavItem[];
  /** Label of the top-level item for the current site, shown as selected. */
  active?: string;
  signIn?: NavLink | NavLink[] | null;
  cta?: NavLink;
  logoHref?: string;
  showSocials?: boolean;
  /** This site's address, such as "https://www.omelora.org". Links to it become relative ("/", "/x"). */
  origin?: string;
};

function Chevron() {
  return (
    <svg className="onav-chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Arrow into a door. */
function SignInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <path d="M10 17l5-5-5-5" />
      <path d="M15 12H3" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

/** The navbar on omelora.org. The same links, logo and buttons by default. */
export function SiteNavbar({
  items = OMELORA_NAV,
  active,
  signIn = OMELORA_SIGN_IN,
  cta = OMELORA_DONATE,
  logoHref = HOME,
  showSocials = true,
  origin,
}: Props) {
  const base = origin?.replace(/\/$/, "");
  const local = (href: string) =>
    base && (href === base || href.startsWith(base + "/")) ? href.slice(base.length) || "/" : href;
  const signIns = signIn ? [signIn].flat() : [];
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!navRef.current?.contains(e.target as Node)) setOpenMenu(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="onav" ref={navRef}>
      <div className="onav-inner">
        <Logo href={local(logoHref)} />

        <nav className="onav-links" aria-label="Main">
          {items.map((item) =>
            "items" in item ? (
              <div
                key={item.label}
                className="onav-dropdown"
                onMouseEnter={() => setOpenMenu(item.label)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  className={`onav-link${active === item.label ? " is-active" : ""}`}
                  aria-expanded={openMenu === item.label}
                  onClick={() => setOpenMenu(item.label)}
                >
                  {item.label}
                  <Chevron />
                </button>
                {openMenu === item.label && (
                  <div className="onav-panel">
                    {item.items.map((sub) => (
                      <a key={sub.href} href={local(sub.href)} className="onav-panel-item">
                        <span className="onav-panel-title">{sub.label}</span>
                        {sub.description && <span className="onav-panel-desc">{sub.description}</span>}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a key={item.label} href={local(item.href)} className={`onav-link${active === item.label ? " is-active" : ""}`}>
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="onav-right">
          {showSocials && (
            <div className="onav-socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="onav-social">
                  {s.icon}
                </a>
              ))}
            </div>
          )}
          {signIns.map((link) => (
            <a key={link.href} href={local(link.href)} className="onav-signin">
              <SignInIcon />
              {link.label}
            </a>
          ))}
          <a href={local(cta.href)} className="onav-cta sr-public-pill">
            {cta.label}
          </a>
          <button
            type="button"
            className="onav-menu-btn"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="onav-mobile">
          {items.map((item) =>
            "items" in item ? (
              <div key={item.label} className="onav-mobile-group">
                <span className="onav-mobile-heading">{item.label}</span>
                {item.items.map((sub) => (
                  <a key={sub.href} href={local(sub.href)} className="onav-mobile-link">
                    {sub.label}
                  </a>
                ))}
              </div>
            ) : (
              <a key={item.label} href={local(item.href)} className="onav-mobile-link">
                {item.label}
              </a>
            ),
          )}
          {signIns.length > 0 && (
            <div className="onav-mobile-signins">
              {signIns.map((link) => (
                <a key={link.href} href={local(link.href)} className="onav-signin">
                  <SignInIcon />
                  {link.label}
                </a>
              ))}
            </div>
          )}
          {showSocials && (
            <div className="onav-mobile-socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="onav-social">
                  {s.icon}
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

