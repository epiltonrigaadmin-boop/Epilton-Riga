import { CalendarCheck, Check, MessageCircle, ShieldAlert } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import { RevealObserver } from "./ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "./LandingParts";
import { ProcedureSchema } from "./ProcedureSchema";
import "./landing.css";
import { ProcedureSubscriptions } from "./Subscriptions";
import "./rf.css";
import { ProcedureReviews } from "./Reviews";
import { optimizedPhoto, Photo } from "./Photo";

export const VELA_SLUG = "velashape-v-nine";

const IMG = `/procedury/${VELA_SLUG}`;

export const velaMedia = {
  hero: `${IMG}/hero.jpg`,
  video: "process",
  gallery: ["handpiece.jpg", "thigh.jpg", "side.jpg"],
};

export type VelaCopy = {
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
  techLabel: string;
  techTitle: string;
  tech: { title: string; text: string }[];
  galleryAlt: string[];
  videoAlt: string;
  comboLabel: string;
  comboTitle: string;
  comboIntro: string;
  combo: string[];
  comboOutro: string;
  resultLabel: string;
  resultTitle: string;
  resultIntro: string;
  results: string[];
  resultNote: string;
  stepsLabel: string;
  stepsTitle: string;
  steps: string[];
  stepsCallout: string;
  limitsTitle: string;
  limits: string[];
  finalTitle: string;
  finalText: string;
};

export function VelaPage({ lang, t }: { lang: Lang; t: VelaCopy }) {
  return (
    <main className="v2 rf">
      <RevealObserver />
      <ProcedureSchema lang={lang} slug={VELA_SLUG} />
      <LandingHeader lang={lang} slug={VELA_SLUG} nav={t.nav} />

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
              <BookBtn slug={VELA_SLUG} lang={lang}>{t.book}</BookBtn>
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
          <figure className="v2-hero2-media vs-hero-media">
            <Photo src={velaMedia.hero} alt={t.heroAlt} width={900} height={1125} priority />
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

      <ProcedureSubscriptions slug={VELA_SLUG} lang={lang} soft />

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
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="vs-gallery">
            {velaMedia.gallery.map((file, i) => (
              <figure key={file} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <Photo src={`${IMG}/${file}`} alt={t.galleryAlt[i] ?? t.heroAlt} width={700} height={875} sizes="(max-width: 720px) 70vw, 380px" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-sec v2-dark" id="sochetanie">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label light">{t.comboLabel}</p>
            <h2>{t.comboTitle}</h2>
            <div className="rf-dark-text vs-combo-intro">
              <p>{t.comboIntro}</p>
            </div>
          </div>
          <div data-reveal>
            <ol className="vs-combo">
              {t.combo.map((item, i) => (
                <li key={item}>
                  <span>0{i + 1}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
            <div className="rf-dark-text">
              <p className="rf-highlight">{t.comboOutro}</p>
            </div>
          </div>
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
            <p className="v2-callout">{t.resultNote}</p>
          </div>
        </div>
        <ProcedureReviews slug="velashape-v-nine" lang={lang} />
      </section>

      <section className="v2-sec v2-soft" id="etapy">
        <div className="v2-wrap rf-device">
          <figure className="v2-video" data-reveal>
            <video
              src={`${IMG}/${velaMedia.video}.mp4`}
              poster={optimizedPhoto(`${IMG}/${velaMedia.video}-poster.jpg`, 640)}
              data-autoplay
              muted
              loop
              playsInline
              preload="none"
              aria-label={t.videoAlt}
            />
          </figure>
          <div data-reveal>
            <p className="v2-label">{t.stepsLabel}</p>
            <h2>{t.stepsTitle}</h2>
            <p className="v2-muted">{t.steps[0]}</p>
            <p className="v2-callout">{t.stepsCallout}</p>
            {t.steps.slice(1).map((p) => (
              <p className="v2-muted" key={p}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-sec" id="protivopokazaniya">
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

      <OtherProcedures slug={VELA_SLUG} lang={lang} />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner" data-reveal>
          <div>
            <h2>{t.finalTitle}</h2>
            <p>{t.finalText}</p>
          </div>
          <BookBtn slug={VELA_SLUG} lang={lang} variant="light">{t.book}</BookBtn>
        </div>
      </section>

      <LandingFooter slug={VELA_SLUG} lang={lang} />
    </main>
  );
}
