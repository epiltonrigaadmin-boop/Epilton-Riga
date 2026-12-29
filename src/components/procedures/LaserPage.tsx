import { CalendarCheck, Check, MessageCircle, ShieldAlert } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import { BeforeAfter, RevealObserver } from "./ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "./LandingParts";
import { ProcedureSchema } from "./ProcedureSchema";
import "./landing.css";
import { ProcedureSubscriptions } from "./Subscriptions";
import "./rf.css";
import { ProcedureReviews } from "./Reviews";
import { optimizedPhoto, Photo } from "./Photo";

export const LASER_SLUG = "lazerepilacija";
const IMG = `/procedury/${LASER_SLUG}`;

export const laserMedia: {
  hero: string;
  process?: string;
  processVideo?: string;
  stepsVideo?: string;
  beforeAfter: [string, string][];
} = {
  hero: `${IMG}/hero.jpg`,
  processVideo: "process",
  stepsVideo: "device",
  beforeAfter: [["before.jpg", "after.jpg"]],
};

function LoopVideo({ name, label, className }: { name: string; label: string; className?: string }) {
  return (
    <figure className={className ? `v2-video ${className}` : "v2-video"} data-reveal>
      <video
        src={`${IMG}/${name}.mp4`}
        poster={optimizedPhoto(`${IMG}/${name}-poster.jpg`, 640)}
        data-autoplay
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
    </figure>
  );
}

export type LaserCopy = {
  nav: [string, string][];
  tags: string[];
  title: string;
  titleEm: string;
  lead: string;
  lead2: string;
  book: string;
  proof: [string, string][];
  heroAlt: string;
  heroTag: [string, string];
  whatLabel: string;
  whatTitle: string;
  what: string[];
  whatCallout: string;
  whatNote: string;
  processAlt: string;
  benefitsLabel: string;
  benefitsTitle: string;
  benefits: [string, string][];
  forLabel: string;
  forTitle: string;
  forIntro: string;
  forList: string[];
  stepsLabel: string;
  stepsTitle: string;
  steps: [string, string][];
  resultLabel: string;
  resultTitle: string;
  result: string[];
  resultFine: string;
  baLabel: string;
  baLabels: [string, string];
  baFine: string;
  courseLabel: string;
  courseTitle: string;
  oneTitle: string;
  oneText: string;
  courseCardTitle: string;
  courseText: string;
  careLabel: string;
  careTitle: string;
  beforeTitle: string;
  beforeList: string[];
  afterTitle: string;
  afterList: string[];
  limitsTitle: string;
  limitsText: string;
  finalTitle: string;
  finalText: string;
};

export function LaserPage({ lang, t }: { lang: Lang; t: LaserCopy }) {
  const hasBa = laserMedia.beforeAfter.length > 0;

  return (
    <main className="v2 rf">
      <RevealObserver />
      <ProcedureSchema lang={lang} slug={LASER_SLUG} />
      <LandingHeader lang={lang} slug={LASER_SLUG} nav={t.nav} />

      <section className="v2-hero2">
        <div className="v2-wrap v2-hero2-grid">
          <div className="v2-hero-copy2">
            <p className="v2-kicker">
              <span /> {t.tags.join(" · ")}
            </p>
            <h1>
              {t.title} <em>{t.titleEm}</em>
            </h1>
            <p className="v2-hero-lead">{t.lead}</p>
            <p className="v2-hero-lead v2-hero-lead-2">{t.lead2}</p>
            <div className="v2-hero-actions">
              <BookBtn slug={LASER_SLUG} lang={lang}>{t.book}</BookBtn>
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
            <Photo src={laserMedia.hero} alt={t.heroAlt} priority />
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

      <ProcedureSubscriptions slug={LASER_SLUG} lang={lang} />

      <section className="v2-sec v2-soft" id="chto-eto">
        <div className={laserMedia.process || laserMedia.processVideo ? "v2-wrap rf-device" : "v2-wrap rf-split"}>
          {laserMedia.processVideo ? (
            <LoopVideo name={laserMedia.processVideo} label={t.processAlt} />
          ) : laserMedia.process ? (
            <figure className="rf-device-photo" data-reveal>
              <Photo src={laserMedia.process} alt={t.processAlt} />
            </figure>
          ) : (
            <div data-reveal>
              <p className="v2-label">{t.whatLabel}</p>
              <h2>{t.whatTitle}</h2>
            </div>
          )}
          <div data-reveal>
            {laserMedia.process || laserMedia.processVideo ? (
              <>
                <p className="v2-label">{t.whatLabel}</p>
                <h2>{t.whatTitle}</h2>
              </>
            ) : null}
            <p className="v2-muted">{t.what[0]}</p>
            <p className="v2-callout">{t.whatCallout}</p>
            {t.what.slice(1).map((p) => (
              <p className="v2-muted" key={p}>
                {p}
              </p>
            ))}
            <p className="v2-fine">{t.whatNote}</p>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-dark">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label light">{t.benefitsLabel}</p>
            <h2>{t.benefitsTitle}</h2>
          </div>
          <ol className="v2-benefits">
            {t.benefits.map(([title, text], i) => (
              <li key={title} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-sec" id="komu">
        <div className="v2-wrap v2-pain">
          <div data-reveal>
            <p className="v2-label">{t.forLabel}</p>
            <h2>{t.forTitle}</h2>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">{t.forIntro}</p>
            <ul className="v2-pain-grid">
              {t.forList.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="etapy">
        <div className="v2-wrap rf-steps-layout">
          <div className="rf-steps-head" data-reveal>
            <p className="v2-label">{t.stepsLabel}</p>
            <h2>{t.stepsTitle}</h2>
            <BookBtn slug={LASER_SLUG} lang={lang} variant="outline">{t.book}</BookBtn>
            {laserMedia.stepsVideo ? (
              <LoopVideo name={laserMedia.stepsVideo} label={t.processAlt} className="lz-steps-video" />
            ) : null}
          </div>
          <ol className="v2-steps v2-steps-v">
            {t.steps.map(([title, text], i) => (
              <li key={title} data-reveal className={i === 2 ? "is-key" : ""} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="v2-step-dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-sec" id="rezultat">
        <div className={hasBa ? "v2-wrap v2-result" : "v2-wrap rf-split"}>
          <div data-reveal>
            <p className="v2-label">{t.resultLabel}</p>
            <h2>{t.resultTitle}</h2>
            {hasBa ? (
              <>
                {t.result.map((p) => (
                  <p className="v2-muted" key={p}>
                    {p}
                  </p>
                ))}
                <p className="v2-fine">{t.resultFine}</p>
              </>
            ) : null}
          </div>
          {hasBa ? (
            <div data-reveal>
              <p className="v2-label">{t.baLabel}</p>
              <div className="v2-ba-pair">
                {laserMedia.beforeAfter.map(([before, after]) => (
                  <BeforeAfter key={before} before={`${IMG}/${before}`} after={`${IMG}/${after}`} labels={t.baLabels} />
                ))}
              </div>
              <p className="v2-fine">{t.baFine}</p>
            </div>
          ) : (
            <div data-reveal>
              <p className="v2-muted">{t.result[0]}</p>
              <p className="v2-callout">{t.result[1]}</p>
              <p className="v2-fine">{t.resultFine}</p>
            </div>
          )}
        </div>
        <ProcedureReviews slug="lazerepilacija" lang={lang} />
      </section>

      <section className="v2-sec v2-soft">
        <div className="v2-wrap">
          <div className="v2-head center" data-reveal>
            <p className="v2-label">{t.courseLabel}</p>
            <h2>{t.courseTitle}</h2>
          </div>
          <div className="v2-plans">
            <article data-reveal>
              <h3>{t.oneTitle}</h3>
              <p className="v2-plan-text">{t.oneText}</p>
              <BookBtn slug={LASER_SLUG} lang={lang} variant="outline">{t.book}</BookBtn>
            </article>
            <article className="is-featured" data-reveal>
              <h3>{t.courseCardTitle}</h3>
              <p className="v2-plan-text">{t.courseText}</p>
              <BookBtn slug={LASER_SLUG} lang={lang} variant="light">{t.book}</BookBtn>
            </article>
          </div>
        </div>
      </section>

      <section className="v2-sec" id="podgotovka">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label">{t.careLabel}</p>
            <h2>{t.careTitle}</h2>
          </div>
          <div className="lz-care">
            {[
              [t.beforeTitle, t.beforeList],
              [t.afterTitle, t.afterList],
            ].map(([title, list], i) => (
              <article key={title as string} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <h3>{title as string}</h3>
                <ul>
                  {(list as string[]).map((item) => (
                    <li key={item}>
                      <Check size={16} strokeWidth={2.4} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="protivopokazaniya">
        <div className="v2-wrap">
          <div className="rf-limits" data-reveal>
            <div className="rf-limits-icon" aria-hidden="true">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h2>{t.limitsTitle}</h2>
              <p>{t.limitsText}</p>
            </div>
          </div>
        </div>
      </section>

      <OtherProcedures slug={LASER_SLUG} lang={lang} />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner" data-reveal>
          <div>
            <h2>{t.finalTitle}</h2>
            <p>{t.finalText}</p>
          </div>
          <BookBtn slug={LASER_SLUG} lang={lang} variant="light">{t.book}</BookBtn>
        </div>
      </section>

      <LandingFooter slug={LASER_SLUG} lang={lang} />
    </main>
  );
}
