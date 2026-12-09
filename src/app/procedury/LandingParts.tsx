import { ArrowUpRight, MessageCircle } from "lucide-react";
import { fallbackContent } from "@/data/fallbackContent";
import { ProceduresMenu } from "@/components/ProceduresMenu";

export const links = fallbackContent.links;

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

export function LandingHeader({ nav }: { nav: [string, string][] }) {
  return (
    <header className="v2-top">
      <a className="v2-logo" href="/">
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
        <ProceduresMenu tone="dark" />
        <a className="v2-top-cta" href={links.booking} target="_blank" rel="noreferrer">
          Записаться
        </a>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <>
      <footer className="v2-foot">
        <div className="v2-wrap">
          <a href="/">EPIL_TON Riga</a>
          <a href="/#services">← Все процедуры</a>
        </div>
      </footer>
      <div className="v2-sticky">
        <a href={links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
          <MessageCircle size={20} />
        </a>
        <a className="v2-sticky-main" href={links.booking} target="_blank" rel="noreferrer">
          Записаться на процедуру
        </a>
      </div>
    </>
  );
}
