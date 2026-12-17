import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { LegalPage, metadataFor } from "@/lib/legal/legal-page";
import { generateStaticParams, isLegalLocale } from "@/lib/legal/locale";

type PageProps = {
  params: Promise<{ lang: string }>;
};

export { generateStaticParams };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLegalLocale(lang)) return { title: "Not found" };
  return metadataFor(lang, "delete-account");
}

export default async function DeleteAccountPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLegalLocale(lang)) notFound();
  return <LegalPage lang={lang} slug="delete-account" />;
}
