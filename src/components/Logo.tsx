import * as React from "react";

export const LOGO_URL =
  "https://images.fillout.com/orgid-737092/flowpublicid-uti4bix9xv/widgetid-default/uLyhUKhp6oTaSjVFoLd2M8/LOGO.png";

/** The Omelora logo: sun icon and wordmark, exactly as on omelora.org. Styles: .sr-logo in sunrise.css. Needs Sora loaded. */
export function Logo({ href = "https://www.omelora.org", className }: { href?: string; className?: string }) {
  return (
    <a href={href} className={className ? `sr-logo ${className}` : "sr-logo"}>
      <img src={LOGO_URL} alt="" width={36} height={36} />
      <span>Omelora</span>
    </a>
  );
}
