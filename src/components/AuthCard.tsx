import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { cn } from "../lib/cn";

export interface AuthCardProps {
  title: string;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Shown beside the logo, such as "Bridge". */
  appName?: string;
  icon?: ReactNode;
  /** Room for more than a short form. */
  wide?: boolean;
  /** A real photo beside the form on wide screens, so signing in feels like the rest of the site. */
  image?: { src: string; alt: string; caption?: string };
  /** Small photos in a row under the title. Each is cropped to 4:3. */
  photos?: { src: string; alt: string }[];
  /** Who and what the photos show. */
  photosCaption?: ReactNode;
  /** Right side of the top bar. */
  actions?: ReactNode;
  /** @deprecated The logo comes from the brand settings. */
  logoUrl?: string;
}

/** Sign-in, registration and other pages that ask for one thing. Same type and buttons as the public site. */
export function AuthCard({ title, description, children, footer, appName, icon, wide = false, image, photos, photosCaption, actions }: AuthCardProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sr-content-container flex h-[76px] items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo />
          {appName ? <span className="border-l border-border pl-3 text-base text-muted-foreground">{appName}</span> : null}
        </div>
        {actions}
      </header>
      <div className={cn("sr-content-container grid flex-1 gap-12 pb-16", image && "lg:grid-cols-2 lg:gap-20")}>
        <main className={cn("mx-auto flex w-full flex-col justify-center gap-7 py-8 sm:py-12", wide ? "max-w-[600px]" : "max-w-[440px]")}>
          {/* Centered, like every page title, unless a photo sits beside the form. */}
          <div className={image ? undefined : "text-center"}>
            {icon ? <div className={cn("mb-5", !image && "flex justify-center")}>{icon}</div> : null}
            <h1 className="sr-page-title" data-align={image ? undefined : "center"}>{title}</h1>
            {description ? <p className="sr-lead mt-3">{description}</p> : null}
          </div>
          {photos?.length ? (
            <figure>
              <ul className="flex gap-2 sm:gap-3">
                {photos.map((p) => <li key={p.src} className="min-w-0 flex-1"><img src={p.src} alt={p.alt} className="block aspect-[4/3] w-full rounded-xl bg-muted object-cover" /></li>)}
              </ul>
              {photosCaption ? <figcaption className="mt-3 text-center text-base leading-relaxed text-muted-foreground">{photosCaption}</figcaption> : null}
            </figure>
          ) : null}
          {children}
          {footer ? <div className="text-base leading-relaxed text-muted-foreground">{footer}</div> : null}
        </main>
        {image ? (
          <figure className="relative hidden overflow-hidden rounded-3xl bg-muted lg:block">
            <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-cover" />
            {image.caption ? <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-7 pb-6 pt-20 text-base text-white">{image.caption}</figcaption> : null}
          </figure>
        ) : null}
      </div>
    </div>
  );
}
