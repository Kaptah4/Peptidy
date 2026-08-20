import { useId, useState } from "react";

/**
 * Obal jedné sekce detailu.
 *
 * Sekcí je vždy sedmnáct, vždy ve stejném pořadí, a žádná se nikdy
 * neskrývá. Když data chybí, sekce zůstane a uvnitř je <EmptySection>,
 * protože u většiny látek v tomto katalogu je absence dat ta hlavní
 * informace. Sbalit sekci lze, zmizet ne.
 */
export function CompoundSection({
  index,
  title,
  children,
  defaultOpen = false,
  accessory,
}: {
  index: number;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  accessory?: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();

  return (
    <section className="border-b border-line last:border-b-0">
      <h2>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={contentId}
          className="flex min-h-[3.25rem] w-full items-center gap-3 py-3.5 text-left"
        >
          <span className="font-mono text-[0.6875rem] tabular-nums text-ink-dim">
            {String(index).padStart(2, "0")}
          </span>
          <span className="mr-auto font-serif text-[1.0625rem] text-ink">{title}</span>
          {accessory}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`h-4 w-4 shrink-0 text-ink-dim transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </h2>

      <div id={contentId} hidden={!open} className="pb-6">
        {children}
      </div>
    </section>
  );
}

/** Řádek údaj — hodnota. Popisek vlevo, hodnota vpravo, čísla zarovnaná. */
export function DataRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2 last:border-b-0">
      <span className="shrink-0 text-xs text-ink-dim">{label}</span>
      <span className="text-right text-sm text-ink tabular">{value}</span>
    </div>
  );
}

/** Odstavcový text sekce. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-ink-muted [&_strong]:text-ink">
      {typeof children === "string"
        ? children
            .split("\n\n")
            .map((paragraph, i) => <p key={i}>{paragraph}</p>)
        : children}
    </div>
  );
}

/** Odrážkový seznam s tenkou značkou místo puntíku. */
export function Bullets({ items, tone = "neutral" }: { items: string[]; tone?: "neutral" | "warn" }) {
  if (items.length === 0) return null;

  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
          <span
            aria-hidden
            className="mt-2 h-px w-2.5 shrink-0"
            style={{
              backgroundColor:
                tone === "warn" ? "var(--color-risk-4)" : "var(--color-line-strong)",
            }}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Nadpis uvnitř sekce. */
export function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="eyebrow mt-5 mb-2.5 first:mt-0">{children}</h3>;
}
