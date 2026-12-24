import { useId } from "react";

/** Instagram's icon in its own colors. Decorative: put the word Instagram next to it. */
export function InstagramIcon({ size = 40, className }: { size?: number; className?: string }) {
  const id = useId().replace(/[^\w-]/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`${id}a`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0 -47.6 44.2 0 12.8 51.7)">
          <stop stopColor="#fd5" /><stop offset=".1" stopColor="#fd5" /><stop offset=".5" stopColor="#ff543e" /><stop offset="1" stopColor="#c837ab" />
        </radialGradient>
        <radialGradient id={`${id}b`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="matrix(4.2 20.8 -85.7 17.2 -8 3.5)">
          <stop stopColor="#3771c8" /><stop offset=".128" stopColor="#3771c8" /><stop offset="1" stopColor="#60f" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="48" height="48" rx="11.5" fill={`url(#${id}a)`} /><rect width="48" height="48" rx="11.5" fill={`url(#${id}b)`} />
      <g fill="none" stroke="#fff" strokeWidth="3.4"><rect x="9" y="9" width="30" height="30" rx="8.6" /><circle cx="24" cy="24" r="7" /></g>
      <circle cx="32.4" cy="15.6" r="2" fill="#fff" />
    </svg>
  );
}
