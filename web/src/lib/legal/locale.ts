export const legalLocales = ["en", "sr"] as const;

export type LegalLocale = (typeof legalLocales)[number];

export function isLegalLocale(value: string): value is LegalLocale {
  return value === "en" || value === "sr";
}

export function generateStaticParams() {
  return legalLocales.map((lang) => ({ lang }));
}
