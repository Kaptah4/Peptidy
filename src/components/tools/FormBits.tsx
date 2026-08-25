/** Drobnosti formulářů v nástrojích: pole, přepínač a řádek výsledku. */

export function Field({
  label,
  value,
  onChange,
  placeholder,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suffix?: string;
}) {
  return (
    <label className="block flex-1">
      <span className="eyebrow mb-1.5 block">{label}</span>
      <span className="flex items-center gap-2 rounded-sm border border-line bg-surface px-3 py-2 focus-within:border-line-strong">
        <input
          type="text"
          inputMode="decimal"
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

export function Switch({
  options,
  value,
  onChange,
}: {
  options: Array<{ value: string; label: string }>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex rounded-sm border border-line">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={`flex-1 px-3 py-2 text-sm transition-colors ${
            value === option.value ? "bg-raised text-ink" : "text-ink-dim"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Row({
  label,
  value,
  strong = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
      <span className="shrink-0 text-xs text-ink-dim">{label}</span>
      <span
        className={`text-right tabular ${strong ? "text-lg text-ink" : "text-sm text-ink-muted"}`}
      >
        {value}
      </span>
    </div>
  );
}
