import type { ReactNode } from "react";
import { Card, CardContent } from "./Card";
import { AppNavbar } from "./AppNavbar";

const DEFAULT_LOGO =
  "https://images.fillout.com/orgid-737092/flowpublicid-uti4bix9xv/widgetid-default/s679vNSfbFqQ99wz8NMNkJ/pasted-image-1783539610152-r5ns4yw4.png";

export interface AuthCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  logoUrl?: string;
  appName?: string;
  icon?: ReactNode;
  /** Wider card, for pages with more than a short form. */
  wide?: boolean;
}

export function AuthCard({
  title,
  description,
  children,
  footer,
  logoUrl = DEFAULT_LOGO,
  wide = false,
  appName,
  icon,
}: AuthCardProps) {
  return (
    <div className="flex min-h-screen flex-col bg-sunrise-50">
      {appName ? <AppNavbar appName={appName} /> : null}
      <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
      <Card variant="elevated" className={`w-full ${wide ? "max-w-4xl" : "max-w-[440px]"} border border-border shadow-lg`}>
        <CardContent className="flex flex-col gap-6 p-2 sm:p-4">
          <div className="flex flex-col items-center gap-4">
            {icon ?? (!appName ? (
              <img src={logoUrl} alt="Omelora" className="h-14 w-14 rounded-2xl object-cover shadow-sm" />
            ) : null)}
            <h1 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-[1.65rem]">
              {title}
            </h1>
            {description ? (
              <p className="-mt-2 text-center text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          {children}
          {footer ? (
            <div className="text-center text-sm leading-relaxed text-muted-foreground">
              {footer}
            </div>
          ) : null}
        </CardContent>
      </Card>
      </main>
    </div>
  );
}
