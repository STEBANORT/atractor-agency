import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { enCommon } from "./en/en-common";
import { enFooter } from "./en/en-footer";
import { enPagesA } from "./en/en-pages-a";
import { enPagesB } from "./en/en-pages-b";
import { esCommon } from "./es/es-common";
import { esFooter } from "./es/es-footer";
import { esPagesA } from "./es/es-pages-a";
import { esPagesB } from "./es/es-pages-b";
import type { Dictionary, Lang } from "./i18n-types";

export type { Lang, Dictionary };

export const en: Dictionary = {
  ...enCommon,
  ...enFooter,
  ...enPagesA,
  ...enPagesB,
};

export const es: Dictionary = {
  ...esCommon,
  ...esFooter,
  ...esPagesA,
  ...esPagesB,
};

const dictionaries: Record<Lang, Dictionary> = { en, es };

const STORAGE_KEY = "atractor-lang";

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  t: Dictionary;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Read persisted preference after hydration to avoid SSR mismatch.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "en" || saved === "es") {
        setLangState(saved);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // Keep <html lang> in sync for accessibility / SEO.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => {
      const next: Lang = prev === "en" ? "es" : "en";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value: LangContextValue = {
    lang,
    setLang,
    toggleLang,
    t: dictionaries[lang],
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
