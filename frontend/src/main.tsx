import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "@/app/App";
import { defaultLocale } from "./i18n";
import { LanguageProvider } from "./context/LanguageProvider";
import { IntlWrapper } from "./components/common/IntlWrapper";
import { ClerkLocalizedProvider } from "./context/ClerkLocalizedProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider locale={defaultLocale}>
    <IntlWrapper>
      <ClerkLocalizedProvider>
        <App />
      </ClerkLocalizedProvider>
    </IntlWrapper>
    </LanguageProvider>
  </StrictMode>,
);
