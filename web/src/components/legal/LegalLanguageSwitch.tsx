import Link from "next/link";

import type { LegalLocale, LegalSlug } from "@/lib/legal/locale";

const currentClass = "font-semibold text-[#F0EDE6]";
const otherClass =
  "text-[#C084FC] underline underline-offset-4 hover:text-[#D8B4FE]";

export function LegalLanguageSwitch({
  lang,
  slug,
}: {
  lang: LegalLocale;
  slug: LegalSlug;
}) {
  const label = lang === "sr" ? "Jezik" : "Language";

  return (
    <nav aria-label={label} className="mb-8 flex items-center gap-3 text-[13px]">
      {lang === "sr" ? (
        <span className={currentClass} aria-current="page" lang="sr">
          Srpski
        </span>
      ) : (
        <Link href={`/sr/project567/${slug}`} hrefLang="sr" lang="sr" className={otherClass}>
          Srpski
        </Link>
      )}
      <span aria-hidden className="text-[rgba(240,237,230,0.4)]">
        /
      </span>
      {lang === "en" ? (
        <span className={currentClass} aria-current="page" lang="en">
          English
        </span>
      ) : (
        <Link href={`/en/project567/${slug}`} hrefLang="en" lang="en" className={otherClass}>
          English
        </Link>
      )}
    </nav>
  );
}
