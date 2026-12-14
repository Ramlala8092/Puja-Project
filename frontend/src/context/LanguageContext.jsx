import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "../i18n/translations";

const LanguageContext = createContext(null);
const STORAGE_KEY = "pujaguide.language";

function readInitialLanguage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "hi") return stored;
  } catch {
    // ignore
  }
  return "en";
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readInitialLanguage);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // ignore
    }
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((next) => {
    if (next === "en" || next === "hi") setLanguageState(next);
  }, []);

  const toggleLanguage = useCallback(
    () => setLanguageState((current) => (current === "en" ? "hi" : "en")),
    [],
  );

  /** Pick the localised value of a { en, hi } object. */
  const pick = useCallback(
    (value, fallback = "") => {
      if (value == null) return fallback;
      if (typeof value === "string") return value;
      return value[language] || value.en || value.hi || fallback;
    },
    [language],
  );

  const t = useCallback(
    (key, fallback) => translate(language, key, fallback),
    [language],
  );

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage, t, pick }),
    [language, setLanguage, toggleLanguage, t, pick],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
