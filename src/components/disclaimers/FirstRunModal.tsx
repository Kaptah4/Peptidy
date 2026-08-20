import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { userStore } from "@/data/userStore";

const ACK_KEY = "disclaimer.acknowledged";

/**
 * Blokující upozornění při prvním spuštění.
 *
 * Nedá se odkliknout stranou ani obejít — aplikace za ním nefunguje.
 * Potvrzení se ukládá lokálně, takže se ptá jen jednou na zařízení.
 */
export function FirstRunModal() {
  const { t } = useTranslation();
  const [needsAck, setNeedsAck] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    userStore.appState
      .get(ACK_KEY)
      .then((value) => {
        if (active) {
          setNeedsAck(value !== "1");
          setChecked(true);
        }
      })
      .catch(() => {
        // Když úložiště není k dispozici, upozornění se ukáže vždy.
        // Raději se zeptat podruhé než nezeptat vůbec.
        if (active) {
          setNeedsAck(true);
          setChecked(true);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  if (!checked || !needsAck) return null;

  const accept = () => {
    void userStore.appState.set(ACK_KEY, "1").catch(() => undefined);
    setNeedsAck(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-bg/90 p-4 backdrop-blur-sm sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="first-run-title"
    >
      <div className="max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-surface p-5">
        <h2 id="first-run-title" className="mb-4 font-serif text-xl text-ink">
          {t("firstRun.title")}
        </h2>

        <div className="space-y-3 text-sm leading-relaxed text-ink-muted">
          <p>{t("firstRun.purpose")}</p>
          <p>{t("firstRun.notApproved")}</p>
          <p>{t("firstRun.pricing")}</p>
        </div>

        <button
          type="button"
          onClick={accept}
          className="mt-5 min-h-[2.75rem] w-full rounded-lg bg-accent px-4 font-medium text-bg"
        >
          {t("firstRun.accept")}
        </button>

        <p className="mt-3 text-center text-xs text-ink-dim">
          <Link to="/o-aplikaci" onClick={accept} className="underline underline-offset-2">
            {t("firstRun.fullText")}
          </Link>
        </p>
      </div>
    </div>
  );
}
