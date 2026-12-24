import * as React from "react";
import { BRAND } from "../brand";

export const LOGO_URL = BRAND.logoUrl;

/** The logo: sun icon and wordmark. Styles: .sr-logo in sunrise.css. */
export function Logo({ href = BRAND.siteUrl, className }: { href?: string; className?: string }) {
  return (
    <a href={href} className={className ? `sr-logo ${className}` : "sr-logo"}>
      <img src={LOGO_URL} alt="" width={36} height={36} />
      <span>{BRAND.name}</span>
    </a>
  );
}
