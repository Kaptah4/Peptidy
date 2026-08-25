import { useEffect, useState } from "react";

/**
 * Rám aplikace proti vysunuté klávesnici.
 *
 * Na iOS se přidaná aplikace chová jinak než stránka v prohlížeči. Když se
 * otevře klávesnice, Safari neposune rozvržení, ale odroluje celé okno, aby
 * bylo zaostřené pole vidět, a po zavření klávesnice zůstane okno odrolované.
 * Vlastnost interactive-widget, která to řeší na Androidu, Safari neumí.
 *
 * Rám je proto ukotvený k okrajům obrazovky a zdola se ubírá jen o tolik,
 * kolik zabírá klávesnice. Odvozovat celou výšku z visualViewport se
 * neosvědčilo: na iOS vyjde o kus nižší, než je obrazovka, a dolní navigace
 * se pak vznáší nad spodním okrajem.
 */

/**
 * Menší úbytek plochy než tenhle není klávesnice, ale lišta prohlížeče nebo
 * pruh domovského indikátoru. Takový se ignoruje, aby rám zůstal dole.
 */
const KEYBOARD_THRESHOLD = 100;

export function useAppHeight(): { keyboardOpen: boolean } {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    const viewport = window.visualViewport;

    const apply = () => {
      const hidden = viewport
        ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
        : 0;
      const keyboard = hidden > KEYBOARD_THRESHOLD ? hidden : 0;

      document.documentElement.style.setProperty("--keyboard-inset", `${keyboard}px`);
      setKeyboardOpen(keyboard > 0);
    };

    // Okno samo scrollovat nemá. Když ho tam pošle klávesnice, vrátí se zpátky.
    const resetWindowScroll = () => {
      if (window.scrollY !== 0 || window.scrollX !== 0) window.scrollTo(0, 0);
    };

    apply();

    viewport?.addEventListener("resize", apply);
    viewport?.addEventListener("scroll", apply);
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    window.addEventListener("scroll", resetWindowScroll);

    return () => {
      viewport?.removeEventListener("resize", apply);
      viewport?.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
      window.removeEventListener("orientationchange", apply);
      window.removeEventListener("scroll", resetWindowScroll);
    };
  }, []);

  return { keyboardOpen };
}
