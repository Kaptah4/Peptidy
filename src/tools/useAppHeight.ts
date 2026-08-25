import { useEffect } from "react";

/**
 * Výška aplikace podle skutečně viditelné plochy.
 *
 * Na iOS se přidaná aplikace chová jinak než stránka v prohlížeči. Když se
 * otevře klávesnice, Safari neposune rozvržení, ale odroluje celé okno, aby
 * bylo zaostřené pole vidět. Po zavření klávesnice zůstane okno odrolované:
 * hlavička zmizí pod stavovou lištou a dole zbyde černý pruh. Vlastnost
 * interactive-widget, která to řeší na Androidu, Safari neumí.
 *
 * Řešení má dvě části. Výška se bere z visualViewport, takže se aplikace při
 * otevřené klávesnici zmenší místo aby se schovala pod ní, a okno se vrací
 * na nulu vždy, když se odroluje, protože scrollovat má obsah, ne okno.
 */
export function useAppHeight() {
  useEffect(() => {
    const viewport = window.visualViewport;

    const apply = () => {
      const height = viewport?.height ?? window.innerHeight;
      document.documentElement.style.setProperty("--app-height", `${height}px`);
    };

    // Okno samo scrollovat nemá. Když ho tam pošle klávesnice, vrátí se zpátky.
    const resetWindowScroll = () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
    };

    apply();

    viewport?.addEventListener("resize", apply);
    viewport?.addEventListener("scroll", resetWindowScroll);
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    window.addEventListener("scroll", resetWindowScroll);

    return () => {
      viewport?.removeEventListener("resize", apply);
      viewport?.removeEventListener("scroll", resetWindowScroll);
      window.removeEventListener("resize", apply);
      window.removeEventListener("orientationchange", apply);
      window.removeEventListener("scroll", resetWindowScroll);
    };
  }, []);
}
