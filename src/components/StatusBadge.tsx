import { Badge } from "./Badge";
import type { BadgeVariant } from "./Badge";

const variants: Record<string, BadgeVariant> = {
  accepted: "success",
  active: "success",
  approved: "success",
  completed: "success",
  verified: "success",
  rejected: "destructive",
  refunded: "destructive",
  closed: "outline",
};

/** One color per status in every app. Unknown statuses are outlined. */
export function StatusBadge({ status }: { status: string }) {
  return <Badge variant={variants[status.toLowerCase()] ?? "default"}>{status}</Badge>;
}
