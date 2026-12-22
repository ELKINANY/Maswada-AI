import { defaultLocale, type Locale } from "@/i18n";
import { LanguageContext } from "./LanguageContext";
import { useEffect, useState } from "react";

export function LanguageProvider({ children}: { children: React.ReactNode; locale: Locale; }) {
  const [locale, setLocale] = useState<Locale>(() => {
    const savedLocale = localStorage.getItem("locale");
    return savedLocale === "ar" || savedLocale === "en"
      ? savedLocale
      : defaultLocale;
  });
  const isRTL = locale === "ar";

  const toggleLanguages = () => {
    setLocale((prevLocale) => {
      const nextLocale = prevLocale === "en" ? "ar" : "en";
      localStorage.setItem("locale", nextLocale);
      return nextLocale;
    });
  };

  const setAndPersistLocale = (nextLocale: Locale) => {
    localStorage.setItem("locale", nextLocale);
    setLocale(nextLocale);
  };

  useEffect(() => {
    document.documentElement.dir = isRTL ? "rtl" : "ltr";
    document.documentElement.lang = locale;
  }, [locale, isRTL]);

  const value = {
    locale,
    setLocale: setAndPersistLocale,
    isRTL,
    toggleLanguages
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}