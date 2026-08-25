import { Link, Outlet, useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useAppHeight } from "@/tools/useAppHeight";
import { BottomNav } from "./BottomNav";
import { LanguageToggle } from "./LanguageToggle";

/**
 * Rám aplikace: pevná hlavička, scrollující obsah, pevná bottom navigation.
 * Scrolluje obsahová oblast, ne body — jinak se na mobilu navigace odlepuje
 * při přetažení stránky.
 */
export function AppShell() {
  const location = useLocation();
  const { keyboardOpen } = useAppHeight();
  const mainRef = useRef<HTMLElement>(null);
  const { t } = useTranslation();

  // Při přechodu na jinou obrazovku začít nahoře, ne tam, kde skončila předchozí.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div
      className="fixed inset-x-0 top-0 flex flex-col bg-bg"
      style={{ bottom: "var(--keyboard-inset, 0px)" }}
    >
      <header
        className="shrink-0 border-b border-line bg-surface/95 backdrop-blur"
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <span className="font-serif text-base tracking-tight text-ink">Peptidy</span>
          <LanguageToggle />
        </div>
      </header>

      <main ref={mainRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto max-w-lg px-4 pt-5 pb-8">
          <Outlet />

          {/* Patička je vidět na každé obrazovce — upozornění nepatří do šedi. */}
          <footer className="mt-10 border-t border-line pt-4">
            <Link
              to="/o-aplikaci"
              className="block text-xs leading-relaxed text-balance text-ink-dim underline underline-offset-2 hover:text-ink-muted"
            >
              {t("disclaimer.footerLink")}
            </Link>
            {/* Označení sestavení — podle něj se pozná, jestli zařízení
                nedrží starou verzi z offline cache. Čas je místní. */}
            <p className="mt-2 font-mono text-[0.625rem] tabular-nums text-ink-dim">
              {buildStamp()}
            </p>
          </footer>
        </div>
      </main>

      {/* Nad vysunutou klávesnicí navigace jen ubírá místo, tak zmizí. */}
      {!keyboardOpen && <BottomNav />}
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
