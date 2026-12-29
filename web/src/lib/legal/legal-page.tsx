import type { Metadata } from "next";

import { LegalDocument } from "@/components/legal/LegalDocument";
import { LegalLanguageSwitch } from "@/components/legal/LegalLanguageSwitch";
import { loadLegalMarkdown } from "@/lib/legal/load-document";
import type { LegalLocale, LegalSlug } from "@/lib/legal/locale";

export type { LegalSlug };

export function metadataFor(lang: LegalLocale, slug: LegalSlug): Metadata {
  const document = loadLegalMarkdown(`${slug}-${lang}.md`);
  const canonical = `/${lang}/project567/${slug}`;

  return {
    title: document.title,
    description: document.description,
    alternates: {
      canonical,
      languages: {
        en: `/en/project567/${slug}`,
        "sr-RS": `/sr/project567/${slug}`,
      },
    },
    openGraph: {
      url: canonical,
      title: document.title,
      description: document.description,
    },
  };
}

export function LegalPage({ lang, slug }: { lang: LegalLocale; slug: LegalSlug }) {
  const document = loadLegalMarkdown(`${slug}-${lang}.md`);
  return (
    <>
      <LegalLanguageSwitch lang={lang} slug={slug} />
      <LegalDocument markdown={document.markdown} lang={lang} />
    </>
  );
}
