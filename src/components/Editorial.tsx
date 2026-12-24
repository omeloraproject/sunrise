import type { ElementType, ReactNode } from "react";
import { cn } from "../lib/cn";

/** The big sentence that explains a page, in Sora. One per screen. */
export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("sr-lead", className)}>{children}</p>;
}

export type Figure = { label: string; value: ReactNode };

/** Numbers in a row, with no boxes around them. */
export function Figures({ items, large = false, className }: {
  items: Figure[];
  large?: boolean;
  className?: string;
}) {
  return (
    <dl className={cn("sr-figures", large && "is-large", className)}>
      {items.map((item) => (
        <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>
      ))}
    </dl>
  );
}

/** A list split by lines. Use it instead of a card for each thing. */
export function Rows({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn("sr-rows", className)}>{children}</ul>;
}

/** One line in Rows. With `href` the whole line is a link. */
export function Row({ title, text, side, media, href, link: LinkTag = "a" }: {
  title: ReactNode;
  text?: ReactNode;
  side?: ReactNode;
  media?: ReactNode;
  href?: string;
  link?: ElementType;
}) {
  const body = (
    <>
      {media}
      <span className="sr-row-main">
        <span className="sr-row-title">{title}</span>
        {text ? <span className="sr-row-text">{text}</span> : null}
      </span>
      {side != null ? <span className="sr-row-side">{side}</span> : null}
    </>
  );
  return <li>{href ? <LinkTag href={href} className="sr-row">{body}</LinkTag> : <div className="sr-row">{body}</div>}</li>;
}
