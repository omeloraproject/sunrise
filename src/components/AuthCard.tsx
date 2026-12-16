import type { ReactNode } from "react";
import { Card, CardContent } from "./Card";

const DEFAULT_LOGO =
  "https://images.fillout.com/orgid-737092/flowpublicid-uti4bix9xv/widgetid-default/s679vNSfbFqQ99wz8NMNkJ/pasted-image-1783539610152-r5ns4yw4.png";

export interface AuthCardProps {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  logoUrl?: string;
  /** Wider card, for pages with more than a short form. */
  wide?: boolean;
}

export function AuthCard({
  title,
  children,
  footer,
  logoUrl = DEFAULT_LOGO,
  wide = false,
}: AuthCardProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-sunrise-50 px-4 py-10 sm:px-6">
      <Card variant="elevated" className={`w-full ${wide ? "max-w-4xl" : "max-w-[440px]"} border border-border shadow-lg`}>
        <CardContent className="flex flex-col gap-6 p-2 sm:p-4">
          <div className="flex flex-col items-center gap-4">
            <img src={logoUrl} alt="Omelora" className="h-14 w-14 rounded-2xl object-cover shadow-sm" />
            <h1 className="text-center text-2xl font-bold tracking-tight text-foreground sm:text-[1.65rem]">
              {title}
            </h1>
          </div>
          {children}
          {footer ? (
            <div className="text-center text-sm leading-relaxed text-muted-foreground">
              {footer}
            </div>
          ) : null}
        </CardContent>
      </Card>
    </div>
  );
}
