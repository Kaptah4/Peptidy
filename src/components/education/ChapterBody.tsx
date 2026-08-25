import { useLocalized } from "@/i18n/localized";
import type { Block } from "@/education/types";
import { AnimalDoseCalculator } from "@/components/education/AnimalDoseCalculator";
import { MythIndex } from "@/components/education/MythIndex";

/** Vykreslení bloků kapitoly. Text se dělí na odstavce podle prázdného řádku. */
export function ChapterBody({ blocks }: { blocks: readonly Block[] }) {
  const localized = useLocalized();

  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "heading":
            return (
              <h2 key={i} className="mt-8 font-serif text-[1.0625rem] text-ink first:mt-0">
                {localized(block.text)}
              </h2>
            );

          case "text":
            return (
              <div key={i} className="space-y-3 text-sm leading-relaxed text-ink-muted">
                {localized(block.body)
                  .split("\n\n")
                  .map((paragraph, j) => (
                    <p key={j}>{paragraph}</p>
                  ))}
              </div>
            );

          case "list":
            return (
              <ul key={i} className="space-y-2.5">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <span
                      aria-hidden
                      className="mt-2 h-px w-2.5 shrink-0"
                      style={{ backgroundColor: "var(--color-line-strong)" }}
                    />
                    <span>{localized(item)}</span>
                  </li>
                ))}
              </ul>
            );

          case "note":
            return (
              <p
                key={i}
                className="border-l-2 pl-3 text-sm leading-relaxed text-ink-muted"
                style={{ borderColor: "var(--color-accent-line)" }}
              >
                {localized(block.body)}
              </p>
            );

          case "terms":
            return (
              <dl key={i} className="border-t border-line">
                {block.items.map((item, j) => (
                  <div key={j} className="border-b border-line py-3">
                    <dt className="text-sm text-ink">{localized(item.term)}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-muted">
                      {localized(item.body)}
                    </dd>
                  </div>
                ))}
              </dl>
            );

          case "tool":
            return <AnimalDoseCalculator key={i} />;

          case "mythIndex":
            return <MythIndex key={i} />;
        }
      })}
    </div>
  );
}
