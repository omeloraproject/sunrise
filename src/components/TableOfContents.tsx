"use client";

import * as React from "react";

/** A folded section opens when something links to it. */
function unfold(id: string): HTMLElement | null {
  const el = id ? document.getElementById(id) : null;
  if (!(el instanceof HTMLDetailsElement) || el.open) return null;
  el.open = true;
  return el;
}

export type TocLink = { id: string; label: string };

/** "On this page" list. Highlights the section you're in. Each link's id must be on the page. Styles come with sunrise.css. */
export function TableOfContents({ links, variant, offset = 120, className }: {
  links: TocLink[];
  /** Put both on the page: the sidebar shows on wide screens, the mobile fold-out below 1200px. */
  variant: "sidebar" | "mobile";
  /** A section counts as current once its top is this close to the top of the window. Allow for a sticky header. */
  offset?: number;
  className?: string;
}) {
  const [active, setActive] = React.useState(links[0]?.id);
  const details = React.useRef<HTMLDetailsElement>(null);
  /** The link just clicked. It stays highlighted until the person scrolls, even if its section can't reach the top. */
  const clicked = React.useRef<string | null>(null);

  React.useEffect(() => {
    const update = () => {
      if (clicked.current) return setActive(clicked.current);
      const { scrollHeight } = document.documentElement;
      let current = links[0]?.id;
      for (const { id } of links) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      // At the very bottom, the last section is current even if it is short.
      if (scrollHeight > window.innerHeight + 2 && window.innerHeight + window.scrollY >= scrollHeight - 2) current = links[links.length - 1]?.id;
      setActive(current);
    };
    const release = () => { clicked.current = null; };
    update();
    window.addEventListener("scroll", update, { passive: true });
    for (const type of ["wheel", "touchmove", "keydown"]) window.addEventListener(type, release, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      for (const type of ["wheel", "touchmove", "keydown"]) window.removeEventListener(type, release);
    };
  }, [links, offset]);

  // Arriving with a link to a folded section, such as /page#fundraiser.
  React.useEffect(() => {
    const open = () => unfold(window.location.hash.slice(1))?.scrollIntoView();
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  const list = (
    <ul>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            onClick={() => {
              unfold(link.id); // Before the browser scrolls to it.
              clicked.current = link.id;
              setActive(link.id);
              if (details.current) details.current.open = false;
            }}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );

  if (variant === "mobile") {
    return (
      <details className="sr-toc-mobile" ref={details}>
        <summary>On this page</summary>
        <nav aria-label="On this page">{list}</nav>
      </details>
    );
  }
  return (
    <nav className={className ? `sr-toc ${className}` : "sr-toc"} aria-label="On this page">
      <p>On this page</p>
      {list}
    </nav>
  );
}
