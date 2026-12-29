import { ArrowUpRight, MessageCircle } from "lucide-react";
import { fallbackContent, type Lang } from "@/data/fallbackContent";
import { ProceduresMenu } from "@/components/ProceduresMenu";
import { bookingHref } from "@/data/booking";
import { procedureHref, procedures } from "@/data/procedures";

export const links = fallbackContent.links;

const ui = {
  ru: {
    book: "Записаться",
    bookProcedure: "Записаться на процедуру",
    allProcedures: "← Все процедуры",
    otherProcedures: "Другие процедуры",
    home: "/ru",
    services: "/ru#services",
  },
  lv: {
    book: "Pierakstīties",
    bookProcedure: "Pierakstīties procedūrai",
    allProcedures: "← Visas procedūras",
    otherProcedures: "Citas procedūras",
    home: "/",
    services: "/#services",
  },
} satisfies Record<Lang, Record<string, string>>;

export function BookBtn({
  children,
  slug,
  lang,
  variant = "",
}: {
  children: React.ReactNode;
  slug: string;
  lang: Lang;
  variant?: string;
}) {
  return (
    <a className={`v2-btn ${variant}`} href={bookingHref(slug, lang)} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true">
        <ArrowUpRight size={17} />
      </span>
    </a>
  );
}

export function LandingHeader({
  nav,
  lang = "ru",
  slug,
}: {
  nav: [string, string][];
  lang?: Lang;
  slug: string;
}) {
  const t = ui[lang];

  return (
    <header className="v2-top">
      <a className="v2-logo" href={t.home}>
        EPIL_TON <span>Riga</span>
      </a>
      <nav>
        {nav.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <div className="v2-top-actions">
        <ProceduresMenu tone="dark" lang={lang} />
        <div className="v2-lang" aria-label="Language">
          {(["lv", "ru"] as Lang[]).map((code) => (
            <a
              key={code}
              className={code === lang ? "active" : ""}
              href={procedureHref(slug, code)}
              hrefLang={code}
              lang={code}
              aria-current={code === lang ? "page" : undefined}
            >
              {code.toUpperCase()}
            </a>
          ))}
        </div>
        <a className="v2-top-cta" href={bookingHref(slug, lang)} target="_blank" rel="noreferrer">
          {t.book}
        </a>
      </div>
    </header>
  );
}

export function OtherProcedures({ lang, slug }: { lang: Lang; slug: string }) {
  return (
    <section className="v2-other">
      <div className="v2-wrap">
        <h2>{ui[lang].otherProcedures}</h2>
        <ul>
          {procedures
            .filter((procedure) => procedure.slug !== slug)
            .map((procedure) => (
              <li key={procedure.slug}>
                <a href={procedureHref(procedure.slug, lang)}>
                  {procedure[lang]}
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}

export function LandingFooter({ lang = "ru", slug }: { lang?: Lang; slug: string }) {
  const t = ui[lang];

  return (
    <>
      <footer className="v2-foot">
        <div className="v2-wrap">
          <a href={t.home}>EPIL_TON Riga</a>
          <a href={t.services}>{t.allProcedures}</a>
        </div>
      </footer>
      <div className="v2-sticky">
        <a href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <MessageCircle size={20} />
        </a>
        <a className="v2-sticky-main" href={bookingHref(slug, lang)} target="_blank" rel="noreferrer">
          {t.bookProcedure}
        </a>
      </div>
    </>
  );
}
