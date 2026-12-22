import ar from "./ar.json";
import en from "./en.json";

export const messages = {
  en,
  ar
}

export const defaultLocale = "en";
export const supportedLocales = Object.keys(messages);

export type Locale = keyof typeof messages;