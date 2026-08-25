import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { COMPOUNDS } from "@/data/compounds";

/**
 * Sdílené drobnosti obrazovky Záznamy.
 *
 * Všechna data jsou v zařízení a načítají se z IndexedDB, takže každá sekce
 * potřebuje totéž: seznam, načtení po zápisu a jednoduchý formulář.
 */

/** Načte záznamy a dá k dispozici obnovení po každém zápisu. */
export function useRecords<T>(load: () => Promise<T[]>) {
  const [items, setItems] = useState<T[]>([]);

  const reload = useCallback(() => {
    void load()
      .then(setItems)
      .catch(() => setItems([]));
  }, [load]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { items, reload };
}

/** Dnešek ve tvaru RRRR-MM-DD podle času zařízení. */
export function today(): string {
  const now = new Date();
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "number";
  placeholder?: string;
  suffix?: string;
}) {
  return (
    <label className="block flex-1">
      <span className="eyebrow mb-1.5 block">{label}</span>
      <span className="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2 focus-within:border-line-strong">
        <input
          type={type}
          inputMode={type === "number" ? "decimal" : undefined}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          className="w-full bg-transparent text-base text-ink tabular outline-none placeholder:text-ink-dim"
        />
        {suffix && <span className="shrink-0 text-xs text-ink-dim">{suffix}</span>}
      </span>
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="eyebrow mb-1.5 block">{label}</span>
      <textarea
        value={value}
        placeholder={placeholder}
        rows={2}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink outline-none placeholder:text-ink-dim focus:border-line-strong"
      />
    </label>
  );
}

/** Výběr látky z katalogu. */
export function CompoundSelect({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (id: string) => void;
}) {
  const { t } = useTranslation();

  return (
    <label className="block">
      <span className="eyebrow mb-1.5 block">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-sm border border-line bg-surface px-3 py-2 text-base text-ink"
      >
        <option value="">{t("tracking.chooseCompound")}</option>
        {COMPOUNDS.map((compound) => (
          <option key={compound.id} value={compound.id}>
            {compound.name}
          </option>
        ))}
      </select>
    </label>
  );
}

export function PrimaryButton({
  children,
  onClick,
  disabled = false,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="min-h-[2.75rem] rounded-sm border border-accent-line bg-accent-soft px-4 text-sm text-accent transition-opacity disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export function QuietButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-xs text-ink-dim underline underline-offset-2 transition-colors hover:text-ink-muted"
    >
      {children}
    </button>
  );
}

/** Karta jednoho záznamu v seznamu. */
export function RecordCard({
  title,
  meta,
  tone = "neutral",
  children,
  actions,
}: {
  title: React.ReactNode;
  meta?: React.ReactNode;
  tone?: "neutral" | "warn" | "done";
  children?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  const borderColor =
    tone === "warn" ? "var(--color-risk-4)" : tone === "done" ? "var(--color-line)" : "var(--color-line)";

  return (
    <li
      className="rounded-lg border px-3.5 py-3"
      style={{ borderColor, opacity: tone === "done" ? 0.65 : 1 }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-ink">{title}</span>
        {meta && <span className="shrink-0 text-xs text-ink-dim tabular">{meta}</span>}
      </div>
      {children && <div className="mt-1.5 text-[0.8125rem] leading-relaxed text-ink-muted">{children}</div>}
      {actions && <div className="mt-2.5 flex gap-4">{actions}</div>}
    </li>
  );
}

/** Prázdný stav sekce. Žádné povzbuzování, jen konstatování. */
export function NoRecords({ text }: { text: string }) {
  return <p className="text-sm text-ink-dim">{text}</p>;
}
