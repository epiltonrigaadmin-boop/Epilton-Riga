import { CalendarCheck, Check, ChevronDown, Clock, MessageCircle, ShieldAlert } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import { RevealObserver } from "./ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "./LandingParts";
import { ProcedureSchema } from "./ProcedureSchema";
import "./landing.css";
import { ProcedureSubscriptions } from "./Subscriptions";
import "./rf.css";
import { ProcedureReviews } from "./Reviews";
import { optimizedPhoto, Photo } from "./Photo";

export const ALVI_SLUG = "alvi-prague-3-v-1";

const IMG = `/procedury/${ALVI_SLUG}`;

export const alviMedia = {
  hero: `${IMG}/hero.jpg`,
  gallery: ["device.jpg", "handpieces.jpg", "thigh.jpg", "leg.jpg"],
  cream: `${IMG}/cream.jpg`,
  video: "process",
};

type Tech = { title: string; text: string[]; note?: string };

export type AlviCopy = {
  nav: [string, string][];
  kicker: string;
  title: string;
  titleEm: string;
  lead: string;
  lead2: string;
  book: string;
  proof: [string, string][];
  heroAlt: string;
  heroTag: [string, string];
  galleryAlt: string[];
  creamAlt: string;
  videoAlt: string;
  techLabel: string;
  techTitle: string;
  tech: Tech[];
  creamLabel: string;
  creamTitle: string;
  cream: string[];
  creamSummary: string;
  creamIngredients: [string, string][];
  creamOutro: string;
  creamNote: string;
  knowLabel: string;
  knowTitle: string;
  know: { title: string; text: string[] }[];
  stepsLabel: string;
  stepsTitle: string;
  duration: string;
  stage1Title: string;
  stage1: string[];
  stage2Title: string;
  stage2Intro: string;
  stage2Options: [string, string][];
  stage2Outro: string;
  resultLabel: string;
  resultTitle: string;
  resultIntro: string;
  results: string[];
  resultFine: string;
  resultNote: string;
  limitsTitle: string;
  limits: string[];
  finalTitle: string;
  finalText: string;
};

export function AlviPage({ lang, t }: { lang: Lang; t: AlviCopy }) {
  return (
    <main className="v2 rf">
      <RevealObserver />
      <ProcedureSchema lang={lang} slug={ALVI_SLUG} />
      <LandingHeader lang={lang} slug={ALVI_SLUG} nav={t.nav} />

      <section className="v2-hero2">
        <div className="v2-wrap v2-hero2-grid">
          <div className="v2-hero-copy2">
            <p className="v2-kicker">
              <span /> {t.kicker}
            </p>
            <h1>
              {t.title} <em>{t.titleEm}</em>
            </h1>
            <p className="v2-hero-lead">{t.lead}</p>
            <p className="v2-hero-lead v2-hero-lead-2">{t.lead2}</p>
            <div className="v2-hero-actions">
              <BookBtn slug={ALVI_SLUG} lang={lang}>{t.book}</BookBtn>
              <a className="v2-ghost" href={links.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
            <dl className="v2-proof">
              {t.proof.map(([dt, dd]) => (
                <div key={dt}>
                  <dt>{dt}</dt>
                  <dd>{dd}</dd>
                </div>
              ))}
            </dl>
          </div>
          <figure className="v2-hero2-media">
            <Photo src={alviMedia.hero} alt={t.heroAlt} width={900} height={1125} priority />
            <div className="v2-hero-tag">
              <CalendarCheck size={18} />
              <div>
                <strong>{t.heroTag[0]}</strong>
                <span>{t.heroTag[1]}</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <ProcedureSubscriptions slug={ALVI_SLUG} lang={lang} soft />

      <section className="v2-sec" id="tehnologii">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label">{t.techLabel}</p>
            <h2>{t.techTitle}</h2>
          </div>
          <ol className="am-tech">
            {t.tech.map((item, i) => (
              <li key={item.title} data-reveal>
                <div className="am-tech-head">
                  <span>0{i + 1}</span>
                  <h3>{item.title}</h3>
                </div>
                <div className="am-tech-body">
                  {item.text.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {item.note ? <p className="v2-callout">{item.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>
          <div className="vs-gallery am-gallery">
            {alviMedia.gallery.map((file, i) => (
              <figure key={file} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <Photo src={`${IMG}/${file}`} alt={t.galleryAlt[i] ?? t.heroAlt} width={700} height={875} sizes="(max-width: 720px) 70vw, 380px" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="krem">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label">{t.creamLabel}</p>
            <h2>{t.creamTitle}</h2>
            {t.cream.map((p) => (
              <p className="v2-muted" key={p}>
                {p}
              </p>
            ))}
            <figure className="am-cream-photo">
              <Photo src={alviMedia.cream} alt={t.creamAlt} width={700} height={875} />
            </figure>
          </div>
          <div data-reveal>
            <details className="am-details">
              <summary>
                {t.creamSummary}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <ul>
                {t.creamIngredients.map(([name, text]) => (
                  <li key={name}>
                    <strong>{name}</strong> — {text}
                  </li>
                ))}
              </ul>
            </details>
            <p className="v2-muted">{t.creamOutro}</p>
            <p className="v2-callout">{t.creamNote}</p>
          </div>
        </div>
      </section>

      <section className="v2-sec" id="vazhno">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label">{t.knowLabel}</p>
            <h2>{t.knowTitle}</h2>
          </div>
          <div className="am-know">
            {t.know.map((card, i) => (
              <article key={card.title} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <h3>{card.title}</h3>
                {card.text.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="etapy">
        <div className="v2-wrap rf-steps-layout">
          <div className="rf-steps-head" data-reveal>
            <p className="v2-label">{t.stepsLabel}</p>
            <h2>{t.stepsTitle}</h2>
            <p className="am-duration">
              <Clock size={18} /> {t.duration}
            </p>
            <BookBtn slug={ALVI_SLUG} lang={lang} variant="outline">{t.book}</BookBtn>
            <figure className="v2-video am-steps-video">
              <video
                src={`${IMG}/${alviMedia.video}.mp4`}
                poster={optimizedPhoto(`${IMG}/${alviMedia.video}-poster.jpg`, 640)}
                data-autoplay
                muted
                loop
                playsInline
                preload="none"
                aria-label={t.videoAlt}
              />
            </figure>
          </div>
          <ol className="v2-steps v2-steps-v">
            <li data-reveal>
              <span className="v2-step-dot">1</span>
              <h3>{t.stage1Title}</h3>
              {t.stage1.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </li>
            <li data-reveal className="is-key">
              <span className="v2-step-dot">2</span>
              <h3>{t.stage2Title}</h3>
              <p>{t.stage2Intro}</p>
              <div className="am-options">
                {t.stage2Options.map(([title, text]) => (
                  <div key={title}>
                    <strong>{title}</strong>
                    <span>{text}</span>
                  </div>
                ))}
              </div>
              <p>{t.stage2Outro}</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="v2-sec" id="rezultat">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label">{t.resultLabel}</p>
            <h2>{t.resultTitle}</h2>
            <p className="v2-muted">{t.resultIntro}</p>
          </div>
          <div data-reveal>
            <ul className="v2-pain-grid rf-list">
              {t.results.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="v2-fine">{t.resultFine}</p>
            <p className="v2-callout">{t.resultNote}</p>
          </div>
        </div>
        <ProcedureReviews slug="alvi-prague-3-v-1" lang={lang} />
      </section>

      <section className="v2-sec v2-soft" id="protivopokazaniya">
        <div className="v2-wrap">
          <div className="rf-limits" data-reveal>
            <div className="rf-limits-icon" aria-hidden="true">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h2>{t.limitsTitle}</h2>
              {t.limits.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OtherProcedures slug={ALVI_SLUG} lang={lang} />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner" data-reveal>
          <div>
            <h2>{t.finalTitle}</h2>
            <p>{t.finalText}</p>
          </div>
          <BookBtn slug={ALVI_SLUG} lang={lang} variant="light">{t.book}</BookBtn>
        </div>
      </section>

      <LandingFooter slug={ALVI_SLUG} lang={lang} />
    </main>
  );
}
