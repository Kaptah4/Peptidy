/**
 * Automatické převzetí nové verze.
 *
 * Service worker se sice sám nainstaluje a převezme řízení (skipWaiting
 * a clientsClaim), jenže stránka, která už běží, dál zobrazuje obsah
 * načtený tou starou verzí. Uživateli to vypadá, že se nic nezměnilo,
 * dokud aplikaci nezavře a znovu neotevře — u nainstalované PWA klidně
 * na několik dní.
 *
 * Proto se po výměně service workeru stránka jednou znovu načte.
 *
 * Druhá polovina problému je, kdy se vůbec zjistí, že nová verze existuje.
 * Prohlížeč se ptá při startu, jenže aplikace přidaná na plochu se na iOS
 * obvykle jen probouzí z pozadí a start nenastane celé dny. Proto se na
 * novou verzi ptáme sami: při každém návratu do popředí a jednou za čas,
 * dokud je aplikace otevřená.
 */

/** Jak často se ptát na novou verzi, když aplikace zůstane otevřená. */
const CHECK_INTERVAL_MS = 15 * 60 * 1000;

export function registerUpdates() {
  if (!("serviceWorker" in navigator)) return;

  // Když při startu žádný service worker neřídí stránku, je to první
  // návštěva. Výměna řízení pak znamená první instalaci, ne aktualizaci,
  // a reloadovat kvůli ní by bylo zbytečné bliknutí.
  const hadController = navigator.serviceWorker.controller !== null;

  if (hadController) {
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });
  }

  void navigator.serviceWorker.ready.then((registration) => {
    const check = () => {
      // Bez sítě dotaz nemá smysl a jen by zbytečně selhal.
      if (navigator.onLine === false) return;
      void registration.update().catch(() => {
        // Nedostupný server není důvod cokoli hlásit, zkusí se to příště.
      });
    };

    check();

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") check();
    });
    window.addEventListener("online", check);
    window.setInterval(check, CHECK_INTERVAL_MS);
  });
}
