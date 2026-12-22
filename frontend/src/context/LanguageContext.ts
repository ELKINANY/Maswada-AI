import { type Locale } from "@/i18n";
import { createContext } from "react";

interface LanguageContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  isRTL: boolean;
  toggleLanguages: () => void;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
