import { useLanguage } from "../i18n/LanguageContext";

/**
 * Shows the language the visitor can switch TO:
 * "AR" while the site is in English, "EN" while it is in Arabic.
 */
export default function LanguageSwitcher() {
  const { lang, toggle, copy } = useLanguage();
  const nextIsArabic = lang === "en";
  const visibleLabel = nextIsArabic ? copy.langToggle.ar : copy.langToggle.en;
  const accessibleLabel = nextIsArabic
    ? copy.langToggle.toArabic
    : copy.langToggle.toEnglish;
  const name = `${visibleLabel} · ${accessibleLabel}`;

  return (
    <button
      type="button"
      className="lang-switch"
      onClick={toggle}
      aria-label={name}
      title={accessibleLabel}
    >
      <span className="lang-switch-label" aria-hidden="true">
        {visibleLabel}
      </span>
    </button>
  );
}
