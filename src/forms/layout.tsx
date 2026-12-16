import * as React from "react";
import { Logo } from "../components/Logo";
import { OrgLink, type Org } from "../components/OrgLink";
import { ProjectCard } from "../components/ProjectCard";
import { TableOfContents, type TocLink } from "../components/TableOfContents";
import { ShareButton } from "./ShareButton";

/** Form page building blocks. Styles: forms.css. Rules: README, "Form pages". */

/** The whole form: one card with the logo and Share button along the top, then the title and everything else. No navbar. */
export function FormPage({ title, description, sections = [], children }: { title: string; /** One grey sentence under the title. */ description?: string; /** "On this page" links. Each id must be on the page. */ sections?: TocLink[]; children: React.ReactNode }) {
  return (
    <main className="srf-page">
      {sections.length > 0 && <TableOfContents className="srf-toc" links={sections} variant="sidebar" />}
      <div className="srf-card">
        <header className="srf-top">
          <Logo />
          <ShareButton />
        </header>
        <h1 className="srf-title">{title}</h1>
        {description && <p className="srf-lede">{description}</p>}
        {sections.length > 0 && <TableOfContents links={sections} variant="mobile" />}
        {children}
      </div>
    </main>
  );
}

/** A group of fields under a large heading, with a line above it. */
export function FormSection({ id, heading, children }: { id?: string; heading: string; children: React.ReactNode }) {
  return (
    <section id={id} className="srf-section" aria-label={heading}>
      <h2 className="srf-heading">{heading}</h2>
      {children}
    </section>
  );
}

export type Stat = { label: string; value: React.ReactNode };

/** The selected project: wide photo, title, place, a sentence, optional longer text, and a row of facts. */
export function ProjectFeature({ id, label, title, href, place, description, more, image, stats = [], heading: Heading = "h2" }: {
  id?: string;
  /** "h1" when the project is what the page is about. */
  heading?: "h1" | "h2";
  /** Small grey line above the title. */
  label?: string;
  title: string;
  href?: string;
  /** Such as "Nsukka, Enugu, Nigeria". */
  place?: string | null;
  description?: string | null;
  /** Longer text, folded under "More about this project". */
  more?: string | null;
  image?: ProjectImage | null;
  /** Facts along the bottom, such as the goal and the teams. */
  stats?: Stat[];
}) {
  return (
    <section id={id} className="srf-feature" aria-label="Project">
      {image && <img className="srf-feature-photo" src={image.src} alt={image.alt} />}
      <div className="srf-feature-body">
        {label && <p className="srf-feature-label">{label}</p>}
        <Heading>{href ? <a href={href}>{title}</a> : title}</Heading>
        {place && (
          <p className="srf-feature-place">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
            {place}
          </p>
        )}
        {description && <p className="srf-feature-text">{description}</p>}
        {more && (
          <details className="srf-feature-more">
            <summary>More about this project</summary>
            <p>{more}</p>
          </details>
        )}
        {stats.length > 0 && (
          <dl className="srf-stats">
            {stats.map((s) => (
              <div key={s.label}><dd>{s.value}</dd><dt>{s.label}</dt></div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

/** A short heading and sentence, such as "What happens next?". */
export function FormNote({ id, heading, children }: { id?: string; heading: string; children: React.ReactNode }) {
  return (
    <section id={id} className="srf-note-block" aria-label={heading}>
      <h2>{heading}</h2>
      <p>{children}</p>
    </section>
  );
}

export type ProjectImage = { src: string; alt: string };

/** Not used right now; ProjectOverview replaced it. What the form is for, kept short: name, a sentence, one quiet line of facts, a link, and a thumbnail at the top right. */
export function ProjectBanner({ id, title, dates, partner, description, image, href, linkLabel = "View project" }: {
  id?: string;
  title: string;
  /** Such as "November 15 to December 18, 2026". */
  dates?: string | null;
  /** The center the project is for. */
  partner?: Org | null;
  description?: string | null;
  image?: ProjectImage | null;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <section id={id} className={image ? "srf-project has-photo" : "srf-project"} aria-label="Project">
      <h2>{title}</h2>
      {image && <img src={image.src} alt={image.alt} />}
      <div className="srf-project-body">
        {description && <p>{description}</p>}
        {(dates || partner) && (
          <div className="srf-meta">
            {dates}
            {dates && partner && <span aria-hidden="true"> · </span>}
            {partner && <OrgLink {...partner} icon={false} />}
          </div>
        )}
        {href && <a className="srf-link" href={href}>{linkLabel} <span aria-hidden="true">→</span></a>}
      </div>
    </section>
  );
}

/** The project's card from omelora.org, with a longer description and the teams supporting it alongside. */
export function ProjectOverview({ id, teamsId, title, text, imageUrl, href, teams, about }: {
  id?: string;
  /** Anchor for the team list. */
  teamsId?: string;
  title: string;
  text?: string | null;
  imageUrl?: string | null;
  href: string;
  teams: Participant[];
  /** Longer description, beside the card. Line breaks are kept. */
  about?: string | null;
}) {
  return (
    <section id={id} className="srf-overview" aria-label="Project">
      <ProjectCard small heading="h2" href={href} title={title} summary={text} imageUrl={imageUrl} teams={teams} />
      <div className="srf-overview-side">
        {about && <p className="srf-about">{about}</p>}
        {teams.length > 0 ? <ParticipantList id={teamsId} heading="Teams" items={teams} /> : (
          <section id={teamsId} className="srf-participants" aria-label="Teams"><h2>Teams</h2><p>No teams yet. Be the first!</p></section>
        )}
      </div>
    </section>
  );
}

export type Participant = Org & { detail?: string | null };

/** Who is already taking part: a compact list. Long lists fold after the first three. */
export function ParticipantList({ id, heading, items }: { id?: string; heading: string; items: Participant[] }) {
  if (items.length === 0) return null;
  const first = items.length > 4 ? items.slice(0, 3) : items;
  const rest = items.slice(first.length);
  const list = (shown: Participant[]) => (
    <ul>
      {shown.map(({ detail, ...org }) => (
        <li key={org.id}>
          <OrgLink {...org} />
          {detail && <span className="srf-detail">{detail}</span>}
        </li>
      ))}
    </ul>
  );
  return (
    <section id={id} className="srf-participants" aria-label={heading}>
      <h2>{heading}</h2>
      {list(first)}
      {rest.length > 0 && (
        <details>
          <summary>Show {rest.length} more</summary>
          {list(rest)}
        </details>
      )}
    </section>
  );
}

export type FieldControlProps = { id: string; className: string; "aria-invalid"?: true; "aria-describedby"?: string; "aria-required"?: true };

/** Label (with a subtle * when required), an optional description, the control, then error, caption and helper action. */
export function Field({ label, required, description, note, error, caption, action, children }: {
  label: string;
  /** Adds a subtle * after the label and marks the control required for screen readers. */
  required?: boolean;
  /** Muted text between the label and the control. Use only when the label alone isn't enough. */
  description?: string;
  /** Small grey note after the label, such as "optional". */
  note?: string;
  error?: string;
  caption?: string;
  action?: React.ReactNode;
  children: (props: FieldControlProps) => React.ReactNode;
}) {
  const id = React.useId();
  const describedBy = [description && `${id}-description`, error && `${id}-error`, caption && `${id}-caption`].filter(Boolean).join(" ") || undefined;
  return (
    <div className="srf-field">
      <label className="srf-label" htmlFor={id}>{label}{required && <span className="srf-required" aria-hidden="true"> *</span>}{note && <span className="srf-note"> ({note})</span>}</label>
      {description && <p className="srf-description" id={`${id}-description`}>{description}</p>}
      {children({ id, className: "srf-input", "aria-invalid": error ? true : undefined, "aria-describedby": describedBy, "aria-required": required ? true : undefined })}
      {error && <p className="srf-error" id={`${id}-error`}>{error}</p>}
      {caption && <p className="srf-caption" id={`${id}-caption`}>{caption}</p>}
      {action}
    </div>
  );
}

/** Two fields side by side; stacked on phones. */
export function FieldRow({ children }: { children: React.ReactNode }) {
  return <div className="srf-row">{children}</div>;
}

/** Grey text button under a field, such as "School not listed? Add it manually". */
export function HelperAction(props: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className="srf-helper" />;
}

/** Optional fields, folded away. Give it an id to open it from a TableOfContents link. */
export function Disclosure({ id, label, note, open, onToggle, children }: { id?: string; label: string; note?: string; open: boolean; onToggle: (open: boolean) => void; children: React.ReactNode }) {
  return (
    <details id={id} className="srf-disclosure" open={open} onToggle={(e) => onToggle(e.currentTarget.open)}>
      <summary>{label}{note && <span className="srf-note"> ({note})</span>}</summary>
      {children}
    </details>
  );
}

export function FormAlert({ children }: { children: React.ReactNode }) {
  return <p className="srf-alert" role="alert">{children}</p>;
}

export function SubmitArea({ label, busyLabel, busy, caption }: { label: string; busyLabel: string; busy: boolean; caption?: string }) {
  return (
    <div className="srf-submit">
      <button className="srf-button" type="submit" disabled={busy}>{busy ? busyLabel : label}</button>
      {caption && <p className="srf-caption">{caption}</p>}
    </div>
  );
}
