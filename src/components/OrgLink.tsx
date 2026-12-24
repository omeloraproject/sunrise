import * as React from "react";
import { iconColors } from "../tokens";

/** A team, school or partner center. `id` picks the color, so the same one always looks the same. */
export type Org = { id: string; name: string; imageUrl?: string | null; href?: string | null };

/** The circle color for a person or team. The same id gets the same color on every page and every visit. */
export function iconColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) | 0;
  return iconColors[Math.abs(hash) % iconColors.length];
}

/** "Divine Wounds Orphanage" → "DW". Skips small words. */
function initials(name: string): string {
  const all = name.split(/[\s/–-]+/).filter((w) => new RegExp("[\\p{L}\\p{N}]", "u").test(w));
  const main = all.filter((w) => !/^(the|of|for|and|at|in)$/i.test(w));
  return (main.length ? main : all).slice(0, 2).map((w) => w.match(new RegExp("[\\p{L}\\p{N}]", "u"))![0].toUpperCase()).join("") || "?";
}

/** Round picture, or initials on a color when there's no picture. Sized to the text around it unless `size` (px) is set. */
export function OrgIcon({ id, name, imageUrl, size }: Org & { size?: number }) {
  const style = { ...(size ? { width: size, height: size, fontSize: size / 1.5 } : {}), ...(imageUrl ? {} : { background: iconColor(id) }) };
  return (
    <span className={size ? "sr-org-icon is-sized" : "sr-org-icon"} style={style} aria-hidden="true">
      {imageUrl ? <img src={imageUrl} alt="" /> : <span>{initials(name)}</span>}
    </span>
  );
}

/** Just the icon, linked to the org's page. The name shows on hover and is read aloud. */
export function OrgIconLink({ link: Link = "a", size = 28, ...org }: Org & { link?: React.ElementType; size?: number }) {
  const label = { className: "sr-org-icon-link", title: org.name, "aria-label": org.name };
  const icon = <OrgIcon {...org} size={size} />;
  return org.href ? <Link href={org.href} {...label}>{icon}</Link> : <span role="img" {...label}>{icon}</span>;
}

/** Icon and name, linked to the org's page. Use it wherever a team, school or partner is mentioned, even mid-sentence. */
export function OrgLink({ link: Link = "a", className, icon = true, ...org }: Org & {
  /** The app's link component, such as next/link. */
  link?: React.ElementType;
  className?: string;
  /** False shows the name alone, for quiet lines of small text. */
  icon?: boolean;
}) {
  const cls = className ? `sr-org ${className}` : "sr-org";
  const inside = <>{icon && <OrgIcon {...org} />}{org.name}</>;
  return org.href ? <Link href={org.href} className={cls}>{inside}</Link> : <span className={cls}>{inside}</span>;
}
