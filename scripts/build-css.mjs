// Builds sunrise.css from src/tokens.ts. Run with: npm run build:css
// Node 22.18+ reads the .ts file directly (type stripping).
import { readFileSync, writeFileSync } from "node:fs";
import { tokens } from "../src/tokens.ts";

const kebab = (s) => String(s).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

const lines = [];
for (const [group, values] of Object.entries(tokens)) {
  lines.push("");
  for (const [key, value] of Object.entries(values)) {
    const name = ["--sr", group, kebab(key)].filter(Boolean).join("-");
    lines.push(`  ${name}: ${value};`);
  }
}

const css = `/* Sunrise: Omelora's shared design tokens.
   Generated from src/tokens.ts and src/components.css by scripts/build-css.mjs. Do not edit by hand.
   Import once at the root of an app:  import "@omelora/sunrise/sunrise.css";

   Fonts by role:
     --sr-font-ui     Inter: headings, interface, body, numbers
     --sr-font-lead   Sora: one lead paragraph or statement per screen
   Every other --sr-font-* name is an older alias for Inter. */

:root {${lines.join("\n")}

  --sr-focus: 2px solid var(--sr-blue);
}

@media (max-width: 640px) { :root { --sr-layout-gutter: ${tokens.layout.gutterPhone}; } }

`;

writeFileSync(new URL("../sunrise.css", import.meta.url), css + readFileSync(new URL("../src/components.css", import.meta.url), "utf8"));
console.log("Wrote sunrise.css");
