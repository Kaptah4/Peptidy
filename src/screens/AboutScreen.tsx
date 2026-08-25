import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { databaseStatus } from "@/data/compounds";
import { CHAPTER_LINKS } from "@/education";
import { SupportSection } from "@/components/about/SupportSection";

/**
 * O aplikaci.
 *
 * Poslední záložka a jediné místo, kde aplikace mluví sama o sobě: proč
 * vznikla, co není, jak se pracuje se zdroji a co se děje s uživatelskými
 * daty. Stav databáze se počítá z dat, ne píše ručně, aby nemohl zastarat.
 */
export function AboutScreen() {
  const { t } = useTranslation();
  const status = databaseStatus();

  return (
    <section>
      <h1 className="mb-6 text-xl text-ink">{t("screens.about.title")}</h1>

      <Block title={t("about.purpose.title")}>
        <Paragraphs text={t("about.purpose.body")} />
      </Block>

      <Block title={t("about.isNot.title")}>
        <ul className="space-y-2">
          {asArray<string>(t("about.isNot.items", { returnObjects: true })).map((item, i) => (
            <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-ink-muted">
              <span
                aria-hidden
                className="mt-2 h-px w-2.5 shrink-0"
                style={{ backgroundColor: "var(--color-line-strong)" }}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Block title={t("about.sources.title")}>
        <Paragraphs text={t("about.sources.body")} />
        <Link
          to={`/vzdelavani/${CHAPTER_LINKS.methodology}`}
          className="mt-3 inline-block text-sm text-accent underline underline-offset-2"
        >
          {t("about.sources.methodologyLink")}
        </Link>
      </Block>

      <Block title={t("about.privacy.title")}>
        <Paragraphs text={t("about.privacy.body")} />
      </Block>

      <Block title={t("about.disclaimer.title")}>
        <Paragraphs text={t("about.disclaimer.body")} />
      </Block>

      <Block title={t("about.database.title")}>
        <dl className="border-t border-line">
          <Row label={t("about.database.total")} value={String(status.total)} />
          <Row
            label={t("about.database.complete")}
            value={`${status.complete} / ${status.total}`}
          />
          <Row label={t("about.database.lastVerified")} value={status.lastVerified || "—"} />
          <Row
            label={t("about.database.prices")}
            value={status.pricesCapturedOn ?? t("about.database.noPrices")}
          />
          <Row label={t("about.database.build")} value={buildStamp()} />
        </dl>
        <p className="mt-3 text-xs leading-relaxed text-ink-dim">{t("about.database.note")}</p>
      </Block>

      <Block title={t("about.changelog.title")}>
        <ul className="space-y-3">
          {asArray<{ version: string; body: string }>(
            t("about.changelog.entries", { returnObjects: true }),
          ).map((entry, i) => (
            <li key={i}>
              <p className="font-mono text-[0.6875rem] text-ink-dim">{entry.version}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">{entry.body}</p>
            </li>
          ))}
        </ul>
      </Block>

      <SupportSection />

      <Block title={t("about.contact.title")}>
        <Paragraphs text={t("about.contact.body")} />
      </Block>
    </section>
  );
}

/**
 * Seznamy jsou v překladech uložené jako pole. Kdyby je knihovna vrátila
 * jinak, je lepší nezobrazit nic než spadnout na celé stránce.
 */
function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-5 first:border-t-0 first:pt-0">
      <h2 className="mb-2.5 font-serif text-[1.0625rem] text-ink">{title}</h2>
      {children}
    </div>
  );
}

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-ink-muted">
      {text.split("\n\n").map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2">
      <dt className="shrink-0 text-xs text-ink-dim">{label}</dt>
      <dd className="text-right text-sm text-ink tabular">{value}</dd>
    </div>
  );
}

/** Čas sestavení v místním čase zařízení, ne v UTC. */
function buildStamp(): string {
  const built = new Date(__BUILD_ID__);
  if (Number.isNaN(built.getTime())) return __BUILD_ID__;

  const pad = (value: number) => String(value).padStart(2, "0");
  return (
    `${built.getFullYear()}-${pad(built.getMonth() + 1)}-${pad(built.getDate())} ` +
    `${pad(built.getHours())}:${pad(built.getMinutes())}`
  );
}
