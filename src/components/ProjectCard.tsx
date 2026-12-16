import * as React from "react";
import { OrgIconLink, type Org } from "./OrgLink";
import { PhotoCard } from "./PhotoCard";

/** The project card on omelora.org/projects, the homepage and sign up forms: photo, name, summary, and its teams' icons. */
export function ProjectCard({ href, title, summary, imageUrl, teams, startTeamHref, small, as, heading, link: Link = "a" }: {
  href: string;
  title: string;
  summary?: string | null;
  imageUrl?: string | null;
  teams: Org[];
  /** Where "Be the first to fund this project" goes when there are no teams. Leave out to hide it. */
  startTeamHref?: string | null;
} & Pick<React.ComponentProps<typeof PhotoCard>, "small" | "as" | "heading" | "link">) {
  return (
    <PhotoCard href={href} title={title} text={summary} imageUrl={imageUrl} small={small} as={as} heading={heading} link={Link}>
      {teams.length > 0
        ? teams.map(({ id, name, imageUrl: logo, href: page }) => <OrgIconLink key={id} id={id} name={name} imageUrl={logo} href={page} link={Link} />)
        : startTeamHref ? <Link href={startTeamHref}>Be the first to fund this project →</Link> : null}
    </PhotoCard>
  );
}
