import { useCallback, useEffect, useState } from "react";

/**
 * Pomocníci obrazovky Záznamy, které nejsou komponenty.
 *
 * Jsou ve vlastním souboru schválně: kdyby seděly vedle komponent, přišel by
 * vývojový režim o rychlé překreslování.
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
