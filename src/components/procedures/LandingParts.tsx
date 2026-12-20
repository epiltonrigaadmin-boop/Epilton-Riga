import { ArrowUpRight, MessageCircle } from "lucide-react";
import { fallbackContent, type Lang } from "@/data/fallbackContent";
import { ProceduresMenu } from "@/components/ProceduresMenu";
import { procedureHref } from "@/data/procedures";
import { PriceFloat } from "./PriceFloat";

export const links = fallbackContent.links;

const ui = {
  ru: {
    book: "Записаться",
    bookProcedure: "Записаться на процедуру",
    allProcedures: "← Все процедуры",
    home: "/ru",
    services: "/ru#services",
  },
  lv: {
    book: "Pierakstīties",
    bookProcedure: "Pierakstīties procedūrai",
    allProcedures: "← Visas procedūras",
    home: "/",
    services: "/#services",
  },
} satisfies Record<Lang, Record<string, string>>;

export function BookBtn({ children, variant = "" }: { children: React.ReactNode; variant?: string }) {
  return (
    <a className={`v2-btn ${variant}`} href={links.booking} target="_blank" rel="noreferrer">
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
        <a className="v2-top-cta" href={links.booking} target="_blank" rel="noreferrer">
          {t.book}
        </a>
      </div>
    </header>
  );
}

export function LandingFooter({ lang = "ru", price = null }: { lang?: Lang; price?: string | null }) {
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
        {price ? <span className="v2-sticky-price">{price}</span> : null}
        <a className="v2-sticky-main" href={links.booking} target="_blank" rel="noreferrer">
          {t.bookProcedure}
        </a>
      </div>
      <PriceFloat price={price} label={t.book} href={links.booking} />
    </>
  );
}
