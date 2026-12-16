import * as React from "react";

/** The card omelora.org uses for projects and teams: photo on top, then a linked title, a line or two, and an optional footer. */
export function PhotoCard({ href, title, text, imageUrl, placeholder, children, small = false, as: Tag = "div", heading: Heading = "h3", link: Link = "a" }: {
  href: string;
  title: string;
  text?: React.ReactNode;
  imageUrl?: string | null;
  /** Shown in the photo area when there is no photo. */
  placeholder?: React.ReactNode;
  /** Footer, such as the teams on a project. */
  children?: React.ReactNode;
  /** Tighter text, for cards under about 300px wide. */
  small?: boolean;
  /** "li" inside a list. */
  as?: "div" | "li";
  heading?: "h2" | "h3";
  /** The app's link component, such as next/link. */
  link?: React.ElementType;
}) {
  return (
    <Tag className={small ? "sr-photo-card is-small" : "sr-photo-card"}>
      <Link className="sr-photo-card-photo" href={href} tabIndex={-1} aria-hidden="true">
        {imageUrl ? <img src={imageUrl} alt="" loading="lazy" decoding="async" /> : placeholder}
      </Link>
      <Heading className="sr-photo-card-title"><Link href={href}>{title}</Link></Heading>
      <p className="sr-photo-card-text">{text}</p>
      {children !== undefined && <div className="sr-photo-card-footer">{children}</div>}
    </Tag>
  );
}
