import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router";

import { CHAPTERS, getChapter } from "@/education";
import { ChapterBody } from "@/components/education/ChapterBody";
import { useLocalized } from "@/i18n/localized";

/** Seznam kapitol vzdělávacího modulu. */
export function EducationScreen() {
  const { t } = useTranslation();
  const localized = useLocalized();

  return (
    <section>
      <h1 className="mb-2 text-xl text-ink">{t("screens.education.title")}</h1>
      <p className="mb-6 text-sm leading-relaxed text-ink-muted">{t("education.intro")}</p>

      <ul className="border-t border-line">
        {CHAPTERS.map((chapter) => (
          <li key={chapter.slug} className="border-b border-line">
            <Link to={`/vzdelavani/${chapter.slug}`} className="flex gap-3 py-3.5">
              <span className="font-mono text-[0.6875rem] tabular-nums text-ink-dim">
                {chapter.number}
              </span>
              <span>
                <span className="block font-serif text-[1.0625rem] text-ink">
                  {localized(chapter.title)}
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-dim">
                  {localized(chapter.summary)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Jedna kapitola. */
export function EducationChapterScreen() {
  const { t } = useTranslation();
  const localized = useLocalized();
  const { slug } = useParams();
  const chapter = getChapter(slug ?? "");

  if (!chapter) {
    return (
      <section>
        <p className="text-sm text-ink-muted">{t("education.notFound")}</p>
        <Link to="/vzdelavani" className="mt-4 inline-block text-sm text-accent underline underline-offset-2">
          {t("education.backToList")}
        </Link>
      </section>
    );
  }

  return (
    <article>
      <Link
        to="/vzdelavani"
        className="mb-5 inline-block text-xs text-ink-dim underline underline-offset-2"
      >
        {t("education.backToList")}
      </Link>

      <p className="font-mono text-[0.6875rem] tabular-nums text-ink-dim">{chapter.number}</p>
      <h1 className="mt-1 mb-6 font-serif text-2xl text-ink">{localized(chapter.title)}</h1>

      <ChapterBody blocks={chapter.blocks} />
    </article>
  );
}
