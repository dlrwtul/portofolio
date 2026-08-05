"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { contentFr } from "@/data/content.fr";
import { contentEn } from "@/data/content.en";
import { ui } from "@/data/ui";
import type { ContentData } from "@/data/types";
import type { UiStrings } from "@/data/ui";

export type Lang = "fr" | "en";

const content: Record<Lang, ContentData> = { fr: contentFr, en: contentEn };

const STORAGE_KEY = "portfolio-lang";

type LanguageContextValue = {
  lang: Lang;
  toggleLang: () => void;
  t: ContentData;
  ui: UiStrings;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from localStorage (external system) on mount
      setLang(stored);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function toggleLang() {
    setLang((prev) => {
      const next = prev === "fr" ? "en" : "fr";
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t: content[lang], ui: ui[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
