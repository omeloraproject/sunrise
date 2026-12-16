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
     --sr-font-ui       headings, titles, buttons, inputs, small interface text (DM Sans)
     --sr-font-text     longer descriptions on main and basic pages (Sora)
     --sr-font-meta     grey detail lines and counts (Inter)
     --sr-font-heading, --sr-font-body, --sr-font-label  form pages (Inter, Inter, DM Sans)
     --sr-font-title    form titles (Figtree)
     --sr-font-display  big display words (Athletics) */

:root {${lines.join("\n")}

  --sr-focus: 3px solid var(--sr-navy);
}

`;

writeFileSync(new URL("../sunrise.css", import.meta.url), css + readFileSync(new URL("../src/components.css", import.meta.url), "utf8"));
console.log("Wrote sunrise.css");
