import React, { createContext, useContext, useState, useEffect } from "react";
import translations from "./translations";

export const LanguageContext = createContext({
  lang: "fr",
  setLang: () => {},
  t: (key) => key,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("portfolio-language") === "en" ? "en" : "fr"; }
    catch { return "fr"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("portfolio-language", lang); } catch { /* Browser storage is optional. */ }
  }, [lang]);
  const t = (key) => translations[lang][key] || key;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useTranslation() {
  return useContext(LanguageContext);
}
