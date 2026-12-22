import { useLanguage } from "@/hooks/useLanguage";
import { ClerkProvider } from "@clerk/react";
import { arSA, enUS } from "@clerk/localizations";

export function ClerkLocalizedProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();

  return (
    <ClerkProvider
      publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}
      localization={locale === "ar" ? arSA : enUS}
    >
      {children}
    </ClerkProvider>
  );
}