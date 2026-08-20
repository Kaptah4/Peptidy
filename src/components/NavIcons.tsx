/**
 * Ikony bottom navigation. Tenké linky, žádné plné výplně — stejný
 * jazyk jako ikony kategorií a schémata ve vzdělávacím modulu.
 */

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function CatalogIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3.5" y="4.5" width="7" height="7" rx="1" />
      <rect x="13.5" y="4.5" width="7" height="7" rx="1" />
      <rect x="3.5" y="14.5" width="7" height="5" rx="1" />
      <rect x="13.5" y="14.5" width="7" height="5" rx="1" />
    </svg>
  );
}

export function EducationIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 7.2C10.6 6 8.8 5.4 6.4 5.4H4v12h2.4c2.4 0 4.2.6 5.6 1.8" />
      <path d="M12 7.2c1.4-1.2 3.2-1.8 5.6-1.8H20v12h-2.4c-2.4 0-4.2.6-5.6 1.8" />
      <line x1="12" y1="7.2" x2="12" y2="19" />
    </svg>
  );
}

export function ToolsIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <line x1="5" y1="4" x2="5" y2="9" />
      <line x1="5" y1="13" x2="5" y2="20" />
      <circle cx="5" cy="11" r="2" />
      <line x1="12" y1="4" x2="12" y2="14" />
      <line x1="12" y1="18" x2="12" y2="20" />
      <circle cx="12" cy="16" r="2" />
      <line x1="19" y1="4" x2="19" y2="6" />
      <line x1="19" y1="10" x2="19" y2="20" />
      <circle cx="19" cy="8" r="2" />
    </svg>
  );
}

export function TrackingIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 18.5V5.5" />
      <path d="M4 18.5h16" />
      <path d="M7.5 15l3.5-4.5 3 2.5 4-6" />
    </svg>
  );
}

export function AboutIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <line x1="12" y1="11" x2="12" y2="16.5" />
      <circle cx="12" cy="7.9" r="0.5" fill="currentColor" />
    </svg>
  );
}
