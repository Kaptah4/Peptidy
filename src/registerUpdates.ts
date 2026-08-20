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
 */
export function registerUpdates() {
  if (!("serviceWorker" in navigator)) return;

  // Když při startu žádný service worker neřídí stránku, je to první
  // návštěva. Výměna řízení pak znamená první instalaci, ne aktualizaci,
  // a reloadovat kvůli ní by bylo zbytečné bliknutí.
  const hadController = navigator.serviceWorker.controller !== null;
  if (!hadController) return;

  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return;
    reloading = true;
    window.location.reload();
  });
}
