import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import {
  AboutIcon,
  CatalogIcon,
  EducationIcon,
  ToolsIcon,
  TrackingIcon,
} from "./NavIcons";

const ITEMS = [
  { to: "/", labelKey: "nav.catalog", Icon: CatalogIcon, end: true },
  { to: "/vzdelavani", labelKey: "nav.education", Icon: EducationIcon, end: false },
  { to: "/nastroje", labelKey: "nav.tools", Icon: ToolsIcon, end: false },
  { to: "/zaznamy", labelKey: "nav.tracking", Icon: TrackingIcon, end: false },
  { to: "/o-aplikaci", labelKey: "nav.about", Icon: AboutIcon, end: false },
] as const;

export function BottomNav() {
  const { t } = useTranslation();

  return (
    <nav
      className="shrink-0 border-t border-line bg-surface/95 backdrop-blur"
      /*
       * Pod ikonami zůstává jen tolik místa, aby se klepnutí nepralo
       * s gestem domovského indikátoru. Celý pruh iOS bezpečné zóny by
       * navigaci odsunul zhruba centimetr nad okraj a vypadala by,
       * jako by se vznášela.
       */
      style={{ paddingBottom: "max(calc(env(safe-area-inset-bottom) - 14px), 6px)" }}
      aria-label={t("nav.catalog")}
    >
      <ul className="mx-auto flex max-w-lg">
        {ITEMS.map(({ to, labelKey, Icon, end }) => (
          <li key={to} className="flex-1">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  // 44px minimální dotykový cíl je tvrdý požadavek, ne doporučení.
                  "flex min-h-[3.25rem] flex-col items-center justify-center gap-1 px-1 py-2",
                  "text-[0.6875rem] leading-none transition-colors",
                  isActive ? "text-accent" : "text-ink-dim hover:text-ink-muted",
                ].join(" ")
              }
            >
              <Icon className="h-5 w-5" />
              <span className="truncate">{t(labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
