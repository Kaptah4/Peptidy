import { Outlet, useLocation } from "react-router";
import { useEffect, useRef } from "react";
import { BottomNav } from "./BottomNav";
import { LanguageToggle } from "./LanguageToggle";

/**
 * Rám aplikace: pevná hlavička, scrollující obsah, pevná bottom navigation.
 * Scrolluje obsahová oblast, ne body — jinak se na mobilu navigace odlepuje
 * při přetažení stránky.
 */
export function AppShell() {
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // Při přechodu na jinou obrazovku začít nahoře, ne tam, kde skončila předchozí.
  useEffect(() => {
    mainRef.current?.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="flex h-[100dvh] flex-col bg-bg">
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
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
