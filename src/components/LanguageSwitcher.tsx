import { useLanguage } from "@/i18n/LanguageContext";
import { type Locale, localeLabels } from "@/i18n/translations";

const flags: Record<Locale, string> = {
  de: "🇩🇪",
  nl: "🇳🇱",
  sv: "🇸🇪",
  en: "🇬🇧",
};

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="fixed top-4 right-4 z-50 flex gap-1 bg-card/90 backdrop-blur rounded-lg shadow-md border border-border p-1">
      {(Object.keys(localeLabels) as Locale[]).map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          className={`px-2 py-1 rounded text-sm font-medium transition-colors ${
            locale === l
              ? "bg-primary text-primary-foreground"
              : "hover:bg-muted text-foreground"
          }`}
          title={localeLabels[l]}
        >
          {flags[l]} {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
