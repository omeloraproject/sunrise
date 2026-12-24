import type { CSSProperties, ReactNode } from "react";
import { BRAND } from "../brand";
import { cn } from "../lib/cn";

/** The colors a club can pick. White text on the blue has to be large or bold; the others take any white text. */
export const FUNDRAISER_COLORS = { blue: "#0094ff", green: "#1d7a4c", plum: "#7b3a86", clay: "#b03f2c", ink: "#1f1f1d" } as const;
export type FundraiserColor = keyof typeof FUNDRAISER_COLORS;
export const fundraiserColor = (name: string | null | undefined) => FUNDRAISER_COLORS[(name ?? "") as FundraiserColor] ?? FUNDRAISER_COLORS.blue;

export interface FundraiserPageProps {
  title: string;
  club: string;
  description: string;
  cover?: { src: string; alt: string } | null;
  color?: string;
  raised: string;
  goal: string;
  /** 0 to 100 */
  percent: number;
  supporters?: string;
  facts: { label: string; value: ReactNode }[];
  items: { name: string; description?: string | null; price: string; note?: string; soldOut?: boolean }[];
  itemsTitle?: string;
  project: { name: string; summary: string; href?: string };
  /** The way to pay: a link, an embedded form, or a note that it's over. */
  action: ReactNode;
  footnotes: { title: string; text: ReactNode }[];
}

/** What supporters see. Every club gets the same layout, and changes the photo, words and one color. */
export function FundraiserPage({ title, club, description, cover, color, raised, goal, percent, supporters, facts, items, itemsTitle, project, action, footnotes }: FundraiserPageProps) {
  return (
    <article className="sr-fund sr-content-container pb-20" style={{ "--fund": fundraiserColor(color) } as CSSProperties}>
      <header className="sr-fund-head">
        <p className="mb-3 text-base font-medium text-muted-foreground">{club}</p>
        <h1 className="sr-headline max-w-[18ch] sm:max-w-[22ch]">{title}</h1>
      </header>
      <div className="sr-fund-grid">
        {cover ? <img className="sr-fund-cover" src={cover.src} alt={cover.alt} /> : <div className="sr-fund-cover" />}
        <aside className="sr-fund-panel" aria-label="Give or buy">
          <div>
            <p className="sr-fund-raised">{raised}</p>
            <p className="mb-3 mt-1 text-base text-muted-foreground">raised{goal ? ` of ${goal}` : ""}{supporters ? `, from ${supporters}` : ""}</p>
            <div className="sr-fund-bar" role="progressbar" aria-label={goal ? `${raised} raised of ${goal}` : `${raised} raised`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(Math.min(100, percent))}><span style={{ width: `${Math.max(0, Math.min(100, percent))}%` }} /></div>
          </div>
          {action}
          {facts.length ? <dl className="sr-fund-facts">{facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl> : null}
        </aside>
        <div className="sr-fund-body">
          <p className="sr-fund-text">{description}</p>
          {items.length ? (
            <section>
              <h2 className="mb-4">{itemsTitle}</h2>
              <ul className="sr-rows">{items.map((i) => (
                <li key={i.name}><div className={cn("sr-row", i.soldOut && "opacity-60")}><span className="sr-row-main"><span className="sr-row-title">{i.name}</span>{i.description ? <span className="sr-row-text">{i.description}</span> : null}{i.note ? <span className="sr-row-text">{i.note}</span> : null}</span><span className="sr-row-side">{i.soldOut ? "Sold out" : i.price}</span></div></li>
              ))}</ul>
            </section>
          ) : null}
          <section>
            <h2 className="mb-2">Where the money goes</h2>
            <p className="text-lg leading-relaxed">{project.summary}</p>
            {project.href ? <p className="mt-3"><a className="font-medium text-link underline underline-offset-4" href={project.href}>More about {project.name}</a></p> : null}
          </section>
          {footnotes.map((f) => <section key={f.title}><h2 className="mb-2">{f.title}</h2><div className="text-base leading-relaxed text-muted-foreground">{f.text}</div></section>)}
        </div>
      </div>
    </article>
  );
}

/** The main button on a fundraiser page, in the club's color. */
export function FundraiserButton({ href, children }: { href: string; children: ReactNode }) {
  return <a className="sr-fund-cta" href={href}>{children}</a>;
}

export type FundraiserData = {
  kind: string;
  title: string;
  teamName: string;
  description: string;
  eventDate?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  location?: string | null;
  pickup?: string | null;
  orderDeadline?: string | null;
  contactEmail?: string | null;
  cancellation?: string | null;
  goalCents: number;
  collectedCents: number;
  supporters: number;
  accent?: string | null;
  items: { name: string; description?: string | null; priceCents: number; quantity: number | null; sold: number }[];
};

const money = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: cents % 100 ? 2 : 0 }).format(cents / 100);
const day = (date: string) => new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric" }).format(new Date(date));
const clock = (time: string) => { const [h, m] = time.split(":").map(Number); return `${h % 12 || 12}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`; };

/** Everything FundraiserPage needs, from a saved fundraiser. The preview and the live page both use this, so they can't differ. */
export function describeFundraiser(f: FundraiserData): Omit<FundraiserPageProps, "project" | "action" | "cover"> {
  const facts: FundraiserPageProps["facts"] = [];
  const time = [f.startTime, f.endTime].filter((t): t is string => !!t).map(clock).join(" to ");
  if (f.kind === "ticketed") {
    if (f.eventDate) facts.push({ label: "When", value: [day(f.eventDate), time].filter(Boolean).join(", ") });
    if (f.location) facts.push({ label: "Where", value: f.location });
  }
  if (f.kind === "product") {
    if (f.orderDeadline) facts.push({ label: "Order by", value: day(f.orderDeadline) });
    if (f.eventDate) facts.push({ label: "Pickup day", value: [day(f.eventDate), time].filter(Boolean).join(", ") });
    if (f.pickup) facts.push({ label: "How to pick up", value: f.pickup });
  }
  const footnotes: FundraiserPageProps["footnotes"] = [
    { title: "Paying", text: "You'll pay by card on Givebutter and get a receipt by email. You don't need an account. Givebutter may ask for a tip for itself. It's optional, and you can set it to zero." },
    { title: "Who gets the money", text: <>{BRAND.legalLine} The club never holds it. <a className="font-medium text-link underline underline-offset-4" href={`${BRAND.siteUrl}/fiscal-sponsorship`}>How the money moves</a></> },
  ];
  if (f.cancellation) footnotes.push({ title: "If plans change", text: f.cancellation });
  if (f.contactEmail) footnotes.push({ title: "Questions", text: <>Write to <a className="font-medium text-link underline underline-offset-4" href={`mailto:${f.contactEmail}`}>{f.contactEmail}</a>.</> });
  return {
    title: f.title, club: f.teamName, description: f.description, color: f.accent ?? undefined, raised: money(f.collectedCents), goal: money(f.goalCents),
    percent: f.goalCents ? (f.collectedCents / f.goalCents) * 100 : 0,
    supporters: f.supporters ? `${f.supporters} ${f.supporters === 1 ? "person" : "people"}` : undefined,
    facts, footnotes, itemsTitle: f.kind === "ticketed" ? "Tickets" : "What you can order",
    items: f.items.map((i) => {
      const left = i.quantity === null ? null : Math.max(0, i.quantity - i.sold);
      return { name: i.name, description: i.description, price: money(i.priceCents), soldOut: left === 0, note: left !== null && left > 0 && left <= 10 ? `${left} left` : undefined };
    }),
  };
}
