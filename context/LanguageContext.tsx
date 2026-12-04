"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { en } from "../locales/en";
import { ar } from "../locales/ar";

type Language = "ar" | "en";
type Dictionary = typeof ar;

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

/**
 * Arabic is rendered on the server (best for SEO + first paint, no blank screen).
 * The saved language preference is applied right after hydration.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("ar");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("app-language");
      if (saved === "ar" || saved === "en") setLanguage(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
    try {
      localStorage.setItem("app-language", language);
    } catch {
      /* ignore */
    }
  }, [language]);

  const toggleLanguage = () => setLanguage((prev) => (prev === "ar" ? "en" : "ar"));
  const t: Dictionary = language === "ar" ? ar : en;

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}
