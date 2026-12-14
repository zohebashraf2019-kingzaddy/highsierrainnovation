/** Minimal architectural line illustrations (used where approved photography is not yet available). */
export function MountainLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 220" className={className} fill="none" aria-hidden preserveAspectRatio="none">
      <path d="M0 210 L150 120 L230 160 L380 40 L470 120 L560 80 L700 190 L820 70 L900 130 L1010 20 L1120 140 L1200 100" stroke="currentColor" strokeWidth="1.2" />
      <path d="M0 215 L120 160 L260 190 L400 110 L540 170 L680 120 L830 180 L980 100 L1200 170" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
    </svg>
  );
}

export function LineArt({ kind, className = "" }: { kind: "gutters" | "siding" | "windows" | "frame" | "blueprint" | "foundation"; className?: string }) {
  const stroke = "currentColor";
  return (
    <svg viewBox="0 0 400 300" className={className} fill="none" stroke={stroke} strokeWidth="1.2" aria-hidden>
      {kind === "siding" && (
        <>
          <path d="M60 130 L200 40 L340 130" />
          <rect x="80" y="125" width="240" height="150" />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={i} x1="80" x2="320" y1={137 + i * 11} y2={137 + i * 11} opacity="0.5" />
          ))}
          <rect x="120" y="165" width="50" height="60" fill="#111315" />
          <rect x="230" y="190" width="50" height="85" fill="#111315" />
        </>
      )}
      {kind === "windows" && (
        <>
          <rect x="70" y="40" width="260" height="220" />
          <rect x="90" y="60" width="105" height="180" />
          <rect x="205" y="60" width="105" height="180" />
          <line x1="142" x2="142" y1="60" y2="240" opacity="0.5" />
          <line x1="257" x2="257" y1="60" y2="240" opacity="0.5" />
          <path d="M100 230 L150 150 L180 190 L195 170" opacity="0.6" />
          <path d="M215 230 L250 120 L300 230" opacity="0.6" />
          <line x1="50" x2="350" y1="268" y2="268" />
        </>
      )}
      {kind === "gutters" && (
        <>
          <path d="M40 120 L200 40 L360 120" />
          <path d="M30 125 L370 125 L370 140 L30 140 Z" />
          <path d="M340 140 L340 270 L370 270" />
          <rect x="70" y="140" width="260" height="130" opacity="0.6" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${352 + (i % 2) * 6} ${150 + i * 22} l0 8`} strokeDasharray="2 4" opacity="0.7" />
          ))}
          <path d="M370 270 C385 275 395 280 400 290" strokeDasharray="3 5" />
        </>
      )}
      {kind === "frame" && (
        <>
          <path d="M60 140 L200 50 L340 140" />
          <rect x="70" y="140" width="260" height="130" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={80 + i * 22} x2={80 + i * 22} y1="140" y2="270" opacity="0.5" />
          ))}
          <line x1="70" x2="330" y1="205" y2="205" />
        </>
      )}
      {kind === "blueprint" && (
        <>
          <rect x="40" y="40" width="320" height="220" strokeDasharray="4 4" opacity="0.5" />
          <rect x="70" y="70" width="150" height="110" />
          <rect x="220" y="70" width="110" height="160" />
          <rect x="70" y="180" width="150" height="50" />
          <path d="M120 180 A30 30 0 0 1 150 150" opacity="0.6" />
          <line x1="70" x2="330" y1="55" y2="55" opacity="0.6" />
          <line x1="70" x2="70" y1="50" y2="60" />
          <line x1="330" x2="330" y1="50" y2="60" />
          <text x="185" y="50" fill="currentColor" stroke="none" fontSize="10" textAnchor="middle" fontFamily="monospace">
            48&apos;-0&quot;
          </text>
          <circle cx="300" cy="200" r="10" opacity="0.6" />
        </>
      )}
      {kind === "foundation" && (
        <>
          <path d="M30 150 L370 150" opacity="0.5" strokeDasharray="6 6" />
          <rect x="70" y="150" width="260" height="40" />
          <path d="M70 190 L70 230 L100 230 L100 190 M300 190 L300 230 L330 230 L330 190" />
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1={85 + i * 25} x2={95 + i * 25} y1="165" y2="175" opacity="0.6" />
          ))}
          <path d="M20 240 Q120 225 200 240 T380 240" opacity="0.5" />
          <path d="M120 150 L120 80 M200 150 L200 60 M280 150 L280 80" strokeDasharray="3 5" opacity="0.6" />
        </>
      )}
    </svg>
  );
}

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
