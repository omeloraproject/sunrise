import * as React from "react";

function Palm({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0C4 -40 2 -80 12 -118" stroke="#7a5233" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M12 -118C-12 -140 -40 -134 -54 -112C-34 -122 -10 -122 12 -118ZM12 -118C34 -142 64 -136 78 -112C58 -122 34 -122 12 -118ZM12 -118C-4 -152 -26 -162 -46 -156C-24 -150 -4 -138 12 -118ZM12 -118C26 -152 50 -162 70 -154C48 -150 28 -138 12 -118Z" fill="#2f8a4c" />
    </g>
  );
}

/** A blue sky with hills and palm trees along the bottom, behind whatever you put inside. Styles: .sr-scene in sunrise.css. */
export function Scene({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className ? `sr-scene ${className}` : "sr-scene"}>
      <svg className="sr-scene-art" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0 190C220 110 420 150 640 175C900 205 1140 100 1440 160V420H0Z" fill="#a9d8b0" />
        <path d="M0 250C260 190 470 235 720 245C980 255 1200 190 1440 225V420H0Z" fill="#6cbf7b" />
        <Palm x={110} y={262} size={1.15} />
        <Palm x={190} y={268} size={0.8} />
        <Palm x={1290} y={246} size={1.2} />
        <Palm x={1378} y={250} size={0.85} />
        <path d="M0 320C300 275 560 315 820 305C1080 295 1260 275 1440 300V420H0Z" fill="#e7a36a" />
      </svg>
      {children}
    </div>
  );
}
