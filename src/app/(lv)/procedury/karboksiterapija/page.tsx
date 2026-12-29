import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CalendarCheck, Check, MessageCircle } from "lucide-react";
import { BeforeAfter, RevealObserver } from "@/components/procedures/ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "@/components/procedures/LandingParts";
import { ProcedureSchema } from "@/components/procedures/ProcedureSchema";
import "@/components/procedures/landing.css";
import { ProcedureSubscriptions } from "@/components/procedures/Subscriptions";
import { ProcedureReviews } from "@/components/procedures/Reviews";
import { optimizedPhoto, Photo } from "@/components/procedures/Photo";

export const metadata: Metadata = pageMetadata({
  lang: "lv",
  path: "procedury/karboksiterapija",
  title: "Karboksiterapija sejai Rīgā — bez injekcijām | EPIL_TON",
  description:
    "Neinvazīva karboksiterapija sejai, kaklam un dekoltē Rīgā. Procedūra tiek veikta bez injekcijām. Kurzemes prospekts 15b, Imanta.",
  image: "/images/og/karboksiterapija.jpg",
});

const IMG = "/procedury/karboksiterapija";
const HERO_IMG = `${IMG}/device.jpg`;

const tags = ["Bez injekcijām", "Neinvazīva procedūra", "Ādas mirdzums", "Svaigs un kopts izskats"];

const suitableFor = [
  "pamana blāvu sejas krāsu",
  "ir ar nogurušu ādas izskatu",
  "vēlas piešķirt ādai mirdzumu",
  "vēlas uzlabot ādas vizuālo stāvokli",
  "meklē atsvaidzinošu sejas kopšanu",
  "vēlas sagatavot ādu svarīgam notikumam",
  "dod priekšroku neinvazīvām kosmētiskām procedūrām",
];

const benefits = [
  ["Ādas mirdzums", "Āda izskatās svaigāka, mirdzošāka un koptāka."],
  ["Svaigs izskats", "Palīdz mazināt ādas noguruma un blāvuma vizuālās pazīmes."],
  ["Kopta un mitrināta āda", "Veicina ādas izskata uzlabošanos un komforta sajūtu."],
  ["Vienmērīgāks tonis", "Kopšana ādai, kas izskatās blāva un nevienmērīga."],
  [
    "Saudzīga neinvazīva kopšana",
    "Procedūra tiek veikta bez injekcijām un ir piemērota tiem, kuri dod priekšroku kosmētiskai kopšanai bez agresīvas iejaukšanās.",
  ],
];

const steps = [
  {
    title: "Ādas attīrīšana",
    text: "Saudzīgi attīrām sejas ādu no netīrumiem un kosmētikas paliekām, sagatavojot to procedūrai.",
  },
  {
    title: "Īpaša gela uzklāšana",
    text: "Uz ādas tiek uzklāts īpašs gels, kas izvēlēts atbilstoši konkrētajam karboksiterapijas protokolam.",
  },
  {
    title: "Karboksiterapijas veikšana",
    text: "Ar īpašu manipulu ar uzgali, kas satur nātrija bikarbonātu, secīgi apstrādājam ādas zonas. Komponentu mijiedarbības rezultātā notiek ķīmiska reakcija, kurā izdalās ogļskābā gāze (CO₂). Tā iedarbojas uz ādu, veicina tās mikrocirkulācijas uzlabošanos un audu piesātināšanu ar skābekli.",
    note: "Procedūras laikā varat atslābināties un baudīt patīkamu kopšanu.",
  },
  {
    title: "Noslēguma kopšana",
    text: "Noslēgumā tiek uzklāta atjaunojoša maska, kas palīdz nomierināt un mitrināt ādu. Speciāliste sniegs arī ieteikumus turpmākajai mājas kopšanai.",
  },
];

export default function KarboksiterapijaPageLv() {
  return (
    <main className="v2">
      <RevealObserver />

      <ProcedureSchema lang="lv" slug="karboksiterapija" />
      <LandingHeader
        lang="lv"
        slug="karboksiterapija"
        nav={[
          ["chto-eto", "Par procedūru"],
          ["komu", "Kam piemērota"],
          ["etapy", "Kā notiek"],
          ["rezultat", "Rezultāts"],
        ]}
      />

      <section className="v2-hero2">
        <div className="v2-wrap v2-hero2-grid">
        <div className="v2-hero-copy2">
          <p className="v2-kicker">
            <span /> {tags.join(" · ")}
          </p>
          <h1>
            Karboksiterapija <em>ādas svaigums un mirdzums</em>
          </h1>
          <p className="v2-hero-lead">
            Dāviniet savai ādai svaigumu, mirdzumu un profesionālu kopšanu ar neinvazīvu karboksiterapiju.
          </p>
          <p className="v2-hero-lead v2-hero-lead-2">
            Procedūra tiek veikta bez injekcijām un bez ādas bojāšanas ar adatām. CO₂ iedarbība ir vērsta uz ādas
            izskata uzlabošanu un palīdz piešķirt tai svaigāku, mirdzošāku un koptāku izskatu.
          </p>
          <div className="v2-hero-actions">
            <BookBtn slug="karboksiterapija" lang="lv">Pierakstīties procedūrai</BookBtn>
            <a className="v2-ghost" href={links.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
          <dl className="v2-proof">
            <div>
              <dt>0</dt>
              <dd>injekciju</dd>
            </div>
            <div>
              <dt>CO₂</dt>
              <dd>neinvazīva procedūra</dd>
            </div>
            <div>
              <dt>5–12</dt>
              <dd>procedūras iesaka ražotājs</dd>
            </div>
          </dl>
        </div>
        <figure className="v2-hero2-media">
          <Photo src={HERO_IMG} alt="Karboksiterapijas aparāts EPIL_TON Riga" priority />
          <div className="v2-hero-tag">
            <CalendarCheck size={18} />
            <div>
              <strong>Pieraksts ir atvērts</strong>
              <span>Kurzemes prospekts 15b, Rīga</span>
            </div>
          </div>
        </figure>
        </div>
      </section>

      <ProcedureSubscriptions slug="karboksiterapija" lang="lv" soft />

      <section className="v2-sec" id="komu">
        <div className="v2-wrap v2-pain">
          <div data-reveal>
            <p className="v2-label">Seja · kakls · dekoltē</p>
            <h2>Kam piemērota karboksiterapija?</h2>
            <p className="v2-muted">
              Procedūra ir piemērota sejas, kakla un dekoltē zonas kopšanai — ideāla izvēle blāvai un nogurušai ādai,
              kad vēlaties atgūt svaigumu, dabisku mirdzumu un atpūtušos izskatu.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">Procedūra var būt piemērota tiem, kuri:</p>
            <ul className="v2-pain-grid">
              {suitableFor.map((p) => (
                <li key={p}>
                  <Check size={16} strokeWidth={2.4} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="chto-eto">
        <div className="v2-wrap v2-how">
          <figure className="v2-video" data-reveal>
            <video
              src={`${IMG}/process.mp4`}
              poster={optimizedPhoto(`${IMG}/process-poster.jpg`, 640)}
              data-autoplay
              muted
              loop
              playsInline
              preload="none"
              aria-label="Karboksiterapijas procedūras video"
            />
          </figure>
          <div data-reveal>
            <p className="v2-label">Par procedūru</p>
            <h2>Kas ir karboksiterapija?</h2>
            <p className="v2-muted">
              Karboksiterapija ir kosmētiska procedūra, kuras laikā uz ādas virsmas veidojas ogļskābā gāze (CO₂), kas
              iekļūst ādā.
            </p>
            <p className="v2-callout">
              Atšķirībā no klasiskās karboksiterapijas procedūra tiek veikta <strong>bez injekcijām</strong>.
            </p>
            <p className="v2-muted">
              CO₂ iedarbība ir vērsta uz ādas izskata, svaiguma, mirdzuma un tonusa uzlabošanu.
            </p>
            <p className="v2-muted">
              Procedūra ir piemērota tiem, kuri vēlas uzlabot ādas stāvokli un piešķirt tai svaigāku un koptāku
              izskatu, neizmantojot injekciju metodes.
            </p>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-dark">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label light">Priekšrocības</p>
            <h2>Kādas priekšrocības sniedz procedūra?</h2>
          </div>
          <ol className="v2-benefits">
            {benefits.map(([t, d], i) => (
              <li key={t} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span>0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-sec" id="etapy">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label">Posmi</p>
            <h2>Kā notiek procedūra?</h2>
          </div>
          <div className="v2-steps-layout">
            <div className="v2-steps-media" data-reveal>
              <figure className="v2-steps-photo main">
                <Photo src={`${IMG}/process-cheek.jpg`} alt="Karboksiterapijas veikšana" />
              </figure>
              <figure className="v2-steps-photo inset">
                <Photo src={`${IMG}/process-forehead.jpg`} alt="Karboksiterapijas veikšana" />
              </figure>
            </div>
            <ol className="v2-steps v2-steps-v">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal className={s.note ? "is-key" : ""} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="v2-step-dot">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.note ? <p className="v2-step-note">{s.note}</p> : null}
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="rezultat">
        <div className="v2-wrap v2-result">
          <div data-reveal>
            <p className="v2-label">Rezultāts</p>
            <h2>Procedūras rezultāts</h2>
            <p className="v2-muted">Pēc procedūras āda izskatīsies svaigāka, mirdzošāka un koptāka.</p>
            <p className="v2-muted">
              Karboksiterapija var būt gan patīkama vienreizēja procedūra ādas atsvaidzināšanai, gan daļa no regulāras
              kopšanas.
            </p>
            <p className="v2-fine">
              Rezultāts ir individuāls un atkarīgs no ādas sākotnējā stāvokļa, organisma īpatnībām un ieteiktās
              kopšanas.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-label">Pirms un pēc</p>
            <div className="v2-ba-pair">
              <BeforeAfter before={`${IMG}/before-1.jpg`} after={`${IMG}/after-1.jpg`} labels={["Pirms", "Pēc"]} />
              <BeforeAfter before={`${IMG}/before-2.jpg`} after={`${IMG}/after-2.jpg`} labels={["Pirms", "Pēc"]} />
            </div>
            <p className="v2-fine">Pavelciet slīdni, lai salīdzinātu. Rezultāti ir individuāli un var atšķirties.</p>
          </div>
        </div>
        <ProcedureReviews slug="karboksiterapija" lang="lv" />
      </section>

      <section className="v2-sec">
        <div className="v2-wrap">
          <div className="v2-head center" data-reveal>
            <p className="v2-label">Kurss</p>
            <h2>Cik procedūras ieteicams veikt?</h2>
          </div>
          <div className="v2-plans">
            <article data-reveal>
              <h3>Viena procedūra</h3>
              <p className="v2-plan-text">
                Ādas kopšanai var izvēlēties vienu procedūru, lai atsvaidzinātu un uzlabotu ādas izskatu.
              </p>
              <BookBtn slug="karboksiterapija" lang="lv" variant="outline">Pierakstīties procedūrai</BookBtn>
            </article>
            <article className="is-featured" data-reveal>
              <h3>Procedūru kurss</h3>
              <p className="v2-plan-text">Kompleksākam rezultātam ieteicams procedūru kurss.</p>
              <p className="v2-plan-text">
                Ražotājs iesaka aptuveni <strong>5–12 procedūras</strong>, taču to skaits un biežums tiek izvēlēts
                individuāli, atkarībā no ādas stāvokļa un vēlamā rezultāta.
              </p>
              <BookBtn slug="karboksiterapija" lang="lv" variant="light">Pierakstīties procedūrai</BookBtn>
            </article>
          </div>
        </div>
      </section>

      <OtherProcedures slug="karboksiterapija" lang="lv" />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner" data-reveal>
          <div>
            <h2>Dāviniet savai ādai svaigumu, mirdzumu un profesionālu kopšanu</h2>
            <p>EPIL_TON Riga · Kurzemes prospekts 15b, Imanta, Rīga</p>
          </div>
          <BookBtn slug="karboksiterapija" lang="lv" variant="light">Pierakstīties procedūrai</BookBtn>
        </div>
      </section>

      <LandingFooter slug="karboksiterapija" lang="lv" />
    </main>
  );
}
