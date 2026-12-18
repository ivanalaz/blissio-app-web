import type { Metadata } from "next";
import Link from "next/link";

const STUDIO_EMAIL = "nikolina.nuzda@gmail.com";
const MAILTO = `mailto:${STUDIO_EMAIL}`;

const linkClass = "text-[#C084FC] underline underline-offset-4 hover:text-[#D8B4FE]";

export const metadata: Metadata = {
  title: "Podrška / Support",
  description:
    "Podrška za aplikaciju Project 5,6,7,... Kontakt udruženja je nikolina.nuzda@gmail.com.",
  alternates: {
    canonical: "/project567/support",
  },
};

export default function Project567SupportPage() {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <main id="sadrzaj" className="flex-1">
        <div className="mx-auto max-w-[800px] px-6 py-16 lg:px-12">
          <article>
            <h1 className="mb-6 text-[32px] font-bold leading-[1.1] text-[#F0EDE6] md:text-[40px]">
              Podrška / Support
            </h1>
            <p className="mb-10 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
              Project 5,6,7,... · „Пројекат 5,6,7,...“
            </p>

            <section lang="sr">
              <h2 className="mb-3 text-[22px] font-semibold text-[#F0EDE6]">Srpski</h2>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                Ako vam treba pomoć oko naloga, podataka ili aplikacije, pišite na{" "}
                <a href={MAILTO} className={linkClass}>
                  {STUDIO_EMAIL}
                </a>
                .
              </p>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                Pišite sa adrese e-pošte povezane sa vašim nalogom i opišite šta vam treba. Javićemo
                vam se čim budemo mogli.
              </p>
              <h2 className="mt-10 mb-3 text-[22px] font-semibold text-[#F0EDE6]">Nalog i podaci</h2>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                Da obrišete deo podataka ili ceo nalog, pogledajte{" "}
                <Link href="/sr/project567/delete-account" className={linkClass}>
                  Brisanje naloga
                </Link>
                .
              </p>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                Možete pročitati i{" "}
                <Link href="/sr/project567/privacy" className={linkClass}>
                  Politiku privatnosti
                </Link>{" "}
                i{" "}
                <Link href="/sr/project567/terms" className={linkClass}>
                  Uslove korišćenja
                </Link>
                .
              </p>
            </section>

            <section lang="en" className="mt-10">
              <h2 className="mb-3 text-[22px] font-semibold text-[#F0EDE6]">English</h2>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                If you need help with your account, your data, or the app, email{" "}
                <a href={MAILTO} className={linkClass}>
                  {STUDIO_EMAIL}
                </a>
                .
              </p>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                Please write from the email address connected to your account and describe what you
                need help with. We will get back to you as soon as we can.
              </p>
              <h2 className="mt-10 mb-3 text-[22px] font-semibold text-[#F0EDE6]">
                Account and data
              </h2>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                To delete some of your data or your full account, see{" "}
                <Link href="/en/project567/delete-account" className={linkClass}>
                  Delete Your Account
                </Link>
                .
              </p>
              <p className="mb-4 text-[15px] leading-relaxed text-[rgba(240,237,230,0.72)]">
                You can also read the{" "}
                <Link href="/en/project567/privacy" className={linkClass}>
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link href="/en/project567/terms" className={linkClass}>
                  Terms & Conditions
                </Link>
                .
              </p>
            </section>
          </article>
        </div>
      </main>
    </div>
  );
}
