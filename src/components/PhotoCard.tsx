import * as React from "react";

/** The card omelora.org uses for projects and teams: photo on top, then a linked title, a line or two, and an optional footer. */
export function PhotoCard({ href, title, text, metadata, newTab = false, imageUrl, placeholder, children, small = false, compact = false, as: Tag = "div", heading: Heading = "h3", link: Link = "a" }: {
  href: string;
  title: string;
  text?: React.ReactNode;
  metadata?: React.ReactNode;
  newTab?: boolean;
  imageUrl?: string | null;
  /** Shown in the photo area when there is no photo. */
  placeholder?: React.ReactNode;
  /** Footer, such as the teams on a project. */
  children?: React.ReactNode;
  /** Tighter text, for cards under about 300px wide. */
  small?: boolean;
  compact?: boolean;
  /** "li" inside a list. */
  as?: "div" | "li";
  heading?: "h2" | "h3";
  /** The app's link component, such as next/link. */
  link?: React.ElementType;
}) {
  const linkProps = newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Tag className={`sr-photo-card${small ? " is-small" : ""}${compact ? " is-compact" : ""}`}>
      <Link className="sr-photo-card-photo" href={href} {...linkProps} tabIndex={-1} aria-hidden="true">
        {imageUrl ? <img src={imageUrl} alt="" loading="lazy" decoding="async" /> : placeholder}
      </Link>
      <Heading className="sr-photo-card-title"><Link href={href} {...linkProps}>{title}</Link></Heading>
      {metadata && <p className="sr-photo-card-meta">{metadata}</p>}
      <p className="sr-photo-card-text">{text}</p>
      {children !== undefined && <div className="sr-photo-card-footer">{children}</div>}
    </Tag>
  );
}
