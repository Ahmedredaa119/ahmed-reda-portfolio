/**
 * The AR monogram: white initials on a deep-blue tile, with a baby-blue leg on the R
 * and the same baby-blue dot that ends the name. Shown in the header on phones; the tab icon is src/app/icon.svg.
 */
export function LogoMark() {
  return (
    <svg className="logo-mark" viewBox="0 0 64 64" width="40" height="40" aria-hidden="true">
      <defs>
        <linearGradient id="logo-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--logo-top)" />
          <stop offset="1" stopColor="var(--logo-bottom)" />
        </linearGradient>
        <linearGradient id="logo-shine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="url(#logo-tile)" />
      <rect x="1" y="1" width="62" height="62" rx="15" fill="url(#logo-shine)" stroke="white" strokeOpacity="0.22" strokeWidth="1.5" />
      <g fill="none" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 46 21.5 18 32 46M15 36.5h13" stroke="white" />
        <path d="M38 46V18h7.5a7 7 0 0 1 0 14H38" stroke="white" />
        <path d="m45 32 7 14" stroke="var(--logo-accent)" />
      </g>
      <circle cx="55" cy="18" r="3.2" fill="var(--logo-accent)" />
    </svg>
  );
}
