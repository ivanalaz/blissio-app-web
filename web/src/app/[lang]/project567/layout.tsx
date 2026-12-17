import { isLegalLocale } from "@/lib/legal/locale";

export default async function Project567Layout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  const htmlLang = isLegalLocale(lang) && lang === "sr" ? "sr" : "en";

  return (
    <div lang={htmlLang} className="flex min-h-full flex-1 flex-col">
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto max-w-[800px] px-6 py-16 lg:px-12">{children}</div>
      </main>
    </div>
  );
}
