# Sunrise

Omelora's shared design system — colors, spacing, typography, radii, shadows, and core UI components.

Designed to be reused across Bridge, Activities, and future Omelora web apps.

## The rule

Bridge's look is Sunrise's look. Colors, fonts and shared components live here, and apps use them as they are. If something should look different, change it in Sunrise so every app gets it. Don't override the theme in an app.

## Set up an app

```bash
npm install @omelora/sunrise
```

```ts
// tailwind.config.ts
import type { Config } from "tailwindcss";
import { sunrisePreset } from "@omelora/sunrise/tailwind-preset";

const config: Config = {
  presets: [sunrisePreset as unknown as NonNullable<Config["presets"]>[number]],
  content: ["./src/**/*.{ts,tsx}", "./node_modules/@omelora/sunrise/src/**/*.{ts,tsx}"],
};
export default config;
```

```tsx
// app/layout.tsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
<html lang="en" className={inter.variable}>
```

Add `transpilePackages: ["@omelora/sunrise"]` to `next.config`.

## App components

| Use | For |
| --- | --- |
| `AppShell` | Sidebar, phone navigation and sign out. Pass `link={Link}` so clicks don't reload the page. |
| `DashboardPage`, `DashboardHeader` | Home pages and lists of cards |
| `SummaryCard`, `LinkCard`, `StatCard`, `ProgressBar`, `SectionCard` | Cards on those pages |
| `ReviewPage`, `PageHeader` | Work pages: tables (`lg`), forms (`sm`, `md`) |
| `ReviewToolbar`, `DataTable`, `ReviewPager`, `TableSkeleton`, `EmptyState` | Tables. `hideBelow` drops a column on small screens. |
| `ReviewDialog`, `DetailField` | The pop-up for reviewing one thing |
| `StatusBadge` | Any status. Colors are set in one place. |
| `AuthCard` | Sign-in and other single-card public pages |
| `Button`, `buttonClasses` | Buttons, and links that look like buttons |
| `Input`, `Textarea`, `Select`, `Checkbox` | Form fields |
| `Notice`, `ToastProvider`, `useToast` | Messages in the page, and pop-up messages |
| `typography`, `textColor`, `textLink` | Text styles |

## Publish a change

1. Raise `version` in `package.json`.
2. Run `npm publish`. It builds first.
3. In each app, run `npm install @omelora/sunrise@latest`.

## Shared CSS tokens (any app, Tailwind or not)

`src/tokens.ts` holds the values every Omelora site shares: fonts by role, brand colors, neutrals, type sizes, spacing, radii and button sizes. `npm run build:css` turns it into `sunrise.css`, a set of `--sr-*` CSS variables.

```ts
// app/layout.tsx (or any root stylesheet)
import "@omelora/sunrise/sunrise.css";
```

```css
.card-title { font-family: var(--sr-font-ui); color: var(--sr-ink); }
.card-blurb { font-family: var(--sr-font-text); color: var(--sr-text-soft); }
.card-meta  { font-family: var(--sr-font-meta); font-size: var(--sr-text-sm); color: var(--sr-muted); }
```

Fonts by role:

| Variable | Font | Use for |
| --- | --- | --- |
| `--sr-font-ui` | DM Sans | headings, titles, buttons, inputs, small interface text |
| `--sr-font-text` | Sora | longer descriptions on main and basic pages |
| `--sr-font-meta` | Inter | grey detail lines and counts |
| `--sr-font-display` | Athletics | big display words |

**The rule:** Sora for anything people read as sentences, DM Sans for anything they scan or click.

| On a page | Font |
| --- | --- |
| Page titles and section headings | `--sr-font-ui` |
| Description paragraphs, instruction steps, story text, prose on the landing and text-only pages | `--sr-font-text` |
| Tags, buttons, form labels and inputs, sidebars, status lines ("44 of 75 spots filled") | `--sr-font-ui` |
| Small grey detail lines and counts | `--sr-font-meta` |
| Cards and lists on boards (activities, projects) | `--sr-font-ui`, never Sora |

The font variables read the next/font variables first (`--font-dm-sans`, `--font-sora`, `--font-inter`), so load those fonts with `variable:` set to those names.

To change a token, edit `src/tokens.ts` (shared component styles are in `src/components.css`), run `npm run build:css`, and commit both files.

## Logo

```tsx
import { Logo } from "@omelora/sunrise/logo"; // styles come with sunrise.css
<Logo />            // links to omelora.org
<Logo href="/" />
```

Use this everywhere instead of rebuilding the icon and wordmark.

## Table of contents

```tsx
import { TableOfContents } from "@omelora/sunrise/table-of-contents"; // styles come with sunrise.css

const links = [{ id: "overview", label: "Overview" }, { id: "budget", label: "Budget" }];
<TableOfContents links={links} variant="sidebar" className="my-placement" /> // sticky card, 1200px and wider
<TableOfContents links={links} variant="mobile" />                           // fold-out list, below 1200px
```

Put both on the page. Your page decides where the sidebar goes (`className`). Under a sticky header, set `offset` and `--sr-toc-top`. `--sr-toc-accent` changes the highlight color. `FormPage` adds it for you through `sections`.

## Team, school and partner links

```tsx
import { OrgLink, OrgIcon } from "@omelora/sunrise/org-link"; // styles come with sunrise.css
<OrgLink id={team.id} name={team.name} imageUrl={team.logoUrl} href={`/teams/${team.slug}`} link={Link} />
<OrgIcon id={team.id} name={team.name} imageUrl={team.logoUrl} size={80} />
```

Use `OrgLink` wherever a team, school or partner center is named. It shows the picture, or initials on a color picked from the id, then the linked name. Leave `href` out when there's no public page.

## Navbar

```tsx
import { OmeloraNavbar } from "@omelora/sunrise/navbar"; // styles come with sunrise.css
<OmeloraNavbar origin="https://www.omelora.org" />
```

The bar on omelora.org. Use it on every public Omelora page. `origin` is the site it's on, so links to that site stay on it. It has buttons to log in to Bridge and to Fundraise; pass `signIn` to change them. Bridge and the Fundraise portal use `AppShell` instead. Needs DM Sans, Inter and Sora loaded.

## Scene

```tsx
import { Scene } from "@omelora/sunrise/scene"; // styles come with sunrise.css
<Scene>{cards}</Scene>
```

A painted sky with hills and palm trees behind white cards. For project pages. Keep text inside cards, so it stays easy to read.

## Photo card

```tsx
import { PhotoCard } from "@omelora/sunrise/photo-card"; // styles come with sunrise.css
<PhotoCard href={`/projects/${slug}`} title={name} text={summary} imageUrl={photo} link={Link}>{footer}</PhotoCard>
```

The base card for projects and teams. For a project, use `ProjectCard` from `@omelora/sunrise/project-card`, which adds its teams' icons.

## Form pages

Every Omelora form uses these. Don't write new form CSS in an app.

```tsx
// next.config.ts: transpilePackages: ["@omelora/sunrise"]
import "@omelora/sunrise/sunrise.css";
import "@omelora/sunrise/forms.css";
import { FormPage, FormSection, ProjectCard, ParticipantList, Field, FieldRow, HelperAction, Lookup, Disclosure, SubmitArea, FormAlert } from "@omelora/sunrise/forms";

<FormPage title="Team Fundraiser Registration Form">
  <ProjectOverview title={name} text={oneSentence} imageUrl={photo} href={projectUrl} teams={teams} about={longerDescription} />
  <FormSection heading="Your club">
    <form>
      <Field label="Contact name" error={errors.name}>{(p) => <input {...p} />}</Field>
    </form>
  </FormSection>
</FormPage>
```

Apps keep their own data: `Lookup` takes the options and reports what was typed or picked; it never fetches.

Rules:

- Light grey page (`--sr-form-page-background`, set on `body`), one column (700px). One white, outlined, rounded card holds everything, title included (`FormPage` draws it). Fields are grouped by a plain heading (`FormSection`); only the project card has its own outline inside. Thin borders, compact spacing.
- No navbar. The logo and a Share button sit along the top of the card (`FormPage` draws them).
- `FormPage sections={[{ id, label }]}` adds the "On this page" list: a small card left of the form, or a fold-out list on phones.
- Compact, like Fillout: a 700px card, 32px padding, 16px between fields and sections. Labels 15px medium #374151, with a subtle * when required (`Field required`). Any description goes between the label and the box (`Field description`), in muted grey. Inputs 42px tall, 6px corners, light grey border and a faint shadow. Skip placeholders that repeat the label. Form heading (every form): title in Figtree 30px, weight 500, black, line height 42px (26px on phones; load Figtree as --font-figtree); subtitle 14.4px below in Sora 17.6px, #111 (like the Holiday Service Challenge lead). Set by the --sr-form-title-* and --sr-form-subtitle-* tokens. Other headings are Sora: section headings 19px semibold, project title 18px.
- Project title: DM Sans, 19px, weight 600. Project description: Sora, 16px, line-height 1.65.
- Field labels and buttons in DM Sans. Typed text and helper text in Inter. The main button is yellow, full width, with a grey line under it saying what comes next.
- No eyebrows, taglines, step indicators or review screens. One page, one button.
- `ProjectFeature` introduces the project: wide photo, title, place, a sentence and a row of facts; then `FormNote` for "What happens next?", then `FormSection`s with large headings. (Older: `ProjectOverview`, `ProjectBanner`.)
- Fold optional fields into `Disclosure`. Links are blue (`--sr-blue`, #0a6fd1). Captions and helper actions under fields are grey.
- Only real photos and real names. With none, `ProjectCard` and `ParticipantList` show nothing in that spot.
- Show people only as first name and last initial, and never return their contact details to the browser.
- Required fields get a subtle *. Optional fields say "(optional)".

## Notes

- `src/tokens.ts` is the only place values live. `theme.ts` re-exports the Tailwind scales for Bridge and Activities.
- `PageShell` is a layout shell (sidebar slot + header slot + main), not a full nav implementation.
- Keep this package lean.
# sunrise
