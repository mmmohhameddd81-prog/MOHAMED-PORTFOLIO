import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { copy as content, type Copy, type Lang } from "./content";

type LanguageValue = {
  lang: Lang;
  dir: "ltr" | "rtl";
  copy: Copy;
  setLang: (lang: Lang) => void;
  toggle: () => void;
};

const STORAGE_KEY = "portfolio-language";

const LanguageContext = createContext<LanguageValue | null>(null);

function readStoredLanguage(): Lang {
  if (typeof window === "undefined") return "en";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === "ar" ? "ar" : "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readStoredLanguage);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.title = content[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", content[lang].meta.description);
  }, [lang]);

  const toggle = useCallback(() => {
    setLang((current) => (current === "en" ? "ar" : "en"));
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      copy: content[lang],
      setLang,
      toggle,
    }),
    [lang, toggle]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
