import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CalendarCheck, Check, MessageCircle, ShieldAlert } from "lucide-react";
import { RevealObserver } from "@/components/procedures/ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "@/components/procedures/LandingParts";
import { ProcedureSchema } from "@/components/procedures/ProcedureSchema";
import "@/components/procedures/landing.css";
import { ProcedureSubscriptions } from "@/components/procedures/Subscriptions";
import "@/components/procedures/rf.css";
import { ProcedureReviews } from "@/components/procedures/Reviews";
import { RfVacuum } from "@/components/procedures/RfVacuum";
import { optimizedPhoto, Photo } from "@/components/procedures/Photo";

export const metadata: Metadata = pageMetadata({
  lang: "lv",
  path: "procedury/rf-lifting",
  title: "RF liftings Rīgā — radiofrekvences sejas liftings | EPIL_TON",
  description:
    "RF liftings sejai, kaklam un dekoltē EPIL_TON Rīga: aparātprocedūra ar Alvi Prague PX-7000 ādas elastības un kvalitātes uzlabošanai. Kurzemes prospekts 15b.",
  image: "/images/og/rf-lifting.jpg",
});

const IMG = "/procedury/rf-lifting";
const HERO_IMG = `${IMG}/hero.jpg`;
const ZONE_IMG = [`${IMG}/zone-face.jpg`, `${IMG}/zone-neck.jpg`, `${IMG}/zone-decollete.jpg`];
const DEVICE_IMG = "/images/services/alvi-prague.webp";

const zones = [
  ["Seja", "Sejā ar vecumu saistītās izmaiņas biežāk izpaužas kā elastības samazināšanās, sejas ovāla izmaiņas un grumbu parādīšanās."],
  ["Kakls", "Kaklā pakāpeniski kļūst pamanāmākas krokas un ādas tonusa samazināšanās."],
  ["Dekoltē", "Dekoltē zonā var parādīties sīkas grumbiņas, krokas un fotonovecošanās pazīmes."],
];

const steps = [
  ["Ādas sagatavošana", "Sejas, kakla un dekoltē āda tiek attīrīta no grima, netīrumiem un kosmētisko līdzekļu paliekām."],
  [
    "Kontaktlīdzekļa uzklāšana",
    "Uz apstrādājamās virsmas tiek uzklāts īpašs vadošs krēms, kas paredzēts lietošanai ar RF aprīkojumu. Tas nodrošina nepieciešamo elektrovadošo vidi starp manipulu un ādu.",
  ],
  [
    "Radiofrekvences iedarbība",
    "Speciāliste secīgi apstrādā seju, kaklu un dekoltē ar RF manipulu. Procedūras laikā jūtams pakāpenisks siltums. Iedarbības intensitāte tiek regulēta individuāli, lai seanss noritētu komfortabli.",
  ],
  ["Noslēguma kopšana", "Pēc RF iedarbības pabeigšanas kontaktkrēms tiek noņemts. Uz ādas tiek uzklāta atjaunojoša maska."],
];

const expect = [
  "Ādas stingrības un elastības uzlabošanos.",
  "Gludāku un vienmērīgāku ādas reljefu.",
  "Dažu sīko grumbiņu izteiktības mazināšanos.",
  "Ādas vizuālā blīvuma uzlabošanos.",
  "Koptāku un svaigāku sejas, kakla un dekoltē izskatu.",
  "Mērenu ar vecumu saistītā ļenganuma uzlabošanos.",
];

const suitable = [
  "Ādas stingrības un blīvuma samazināšanās.",
  "Pirmās ar vecumu saistītās izmaiņas.",
  "Mērens ādas ļenganums.",
  "Nelielas grumbiņas un krokas.",
  "Sejas kontūru skaidrības zudums.",
  "Nepieciešamība uzturēt ādas kvalitāti un tonusu.",
];

export default function RfLiftingPageLv() {
  return (
    <main className="v2 rf">
      <RevealObserver />
      <ProcedureSchema lang="lv" slug="rf-lifting" />
      <LandingHeader
        lang="lv"
        slug="rf-lifting"
        nav={[
          ["kozha", "Kāpēc āda zaudē elastību"],
          ["etapy", "Kā notiek"],
          ["rezultat", "Rezultāts"],
          ["ogranicheniya", "Ierobežojumi"],
        ]}
      />

      <section className="v2-hero2">
        <div className="v2-wrap v2-hero2-grid">
          <div className="v2-hero-copy2">
            <p className="v2-kicker">
              <span /> Seja · kakls · dekoltē
            </p>
            <h1>
              RF liftings sejai, kaklam un dekoltē
              <em>darbs ar ādas elastību un kvalitāti</em>
            </h1>
            <p className="v2-hero-lead">
              Ar vecumu saistītās izmaiņas reti aprobežojas ar vienu zonu. Pakāpeniski āda zaudē blīvumu, kļūst mazāk
              elastīga, mainās tās reljefs, parādās grumbas, bet sejas kontūras kļūst mazāk izteiktas. Šie procesi skar ne
              tikai seju, bet arī kaklu un dekoltē zonu.
            </p>
            <p className="v2-hero-lead v2-hero-lead-2">
              Tieši tāpēc RF liftings EPIL_TON Rīga tiek veikts kā vienota kompleksa procedūra, kas apvieno trīs savstarpēji
              saistītas zonas.
            </p>
            <div className="v2-hero-actions">
              <BookBtn slug="rf-lifting" lang="lv">Pierakstīties procedūrai</BookBtn>
              <a className="v2-ghost" href={links.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
            <dl className="v2-proof">
              <div>
                <dt>3</dt>
                <dd>zonas viena seansa laikā</dd>
              </div>
              <div>
                <dt>RF</dt>
                <dd>radiofrekvences tehnoloģija</dd>
              </div>
              <div>
                <dt>PX-7000</dt>
                <dd>Alvi Prague aparāts</dd>
              </div>
            </dl>
          </div>
          <figure className="v2-hero2-media">
            <Photo src={HERO_IMG} alt="RF liftings EPIL_TON Rīga" width={900} height={1125} priority />
            <div className="v2-hero-tag">
              <CalendarCheck size={18} />
              <div>
                <strong>Pieraksts ir atvērts</strong>
                <span>Kurzemes prospekts 15b, Imanta, Rīga</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <ProcedureSubscriptions slug="rf-lifting" lang="lv" soft />

      <section className="v2-sec">
        <div className="v2-wrap rf-intro" data-reveal>
          <p className="v2-label">Par procedūru</p>
          <p className="rf-statement">
            <strong>RF liftings</strong> ir aparātmetode, kuras pamatā ir radiofrekvences enerģijas iedarbība uz audiem.
            Tās uzdevums ir radīt kontrolētu termisko efektu audos, iedarbojoties uz dermas kolagēna struktūrām un
            stimulējot to turpmākās remodelācijas procesus.
          </p>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="kozha">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label">Āda</p>
            <h2>Kāpēc āda zaudē elastību?</h2>
            <p className="v2-muted">
              Lai izprastu RF liftinga principu, ir svarīgi saprast, kas laika gaitā notiek ar ādu.
            </p>
            <p className="v2-muted">
              Vienu no galvenajām lomām tās blīvuma un elastības uzturēšanā spēlē derma — ādas slānis, kurā atrodas
              ārpusšūnu matrikss, kas cita starpā sastāv no kolagēna un elastīna šķiedrām.
            </p>
          </div>
          <div className="rf-trio">
            <article data-reveal>
              <h3>Kolagēns</h3>
              <p>Kolagēns veido ādas strukturālo pamatu, bet elastīns palīdz tai atgriezties sākotnējā stāvoklī pēc izstiepšanas un mehāniskas iedarbības.</p>
            </article>
            <article data-reveal>
              <h3>Fibroblasti</h3>
              <p>
                Ar vecumu fibroblastu — šūnu, kas piedalās ārpusšūnu matriksa komponentu sintēzē — aktivitāte pakāpeniski
                mainās. Esošās kolagēna struktūras arī pakļaujas dabiskai degradācijai.
              </p>
            </article>
            <article className="is-accent" data-reveal>
              <h3>Rezultāts</h3>
              <p>
                Rezultātā āda pakāpeniski zaudē agrāko blīvumu, elastību un spēju saglabāt skaidru reljefu. Īpaši
                pamanāmas šīs izmaiņas ir sejas apakšējā trešdaļā, kaklā un dekoltē zonā.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-dark">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label light">Tehnoloģija</p>
            <h2>Kā radiofrekvences enerģija iedarbojas uz ādu?</h2>
            <figure className="rf-tech-photo">
              <Photo src={`${IMG}/forehead.jpg`} alt="Pieres zonas RF liftings" width={700} height={875} />
            </figure>
          </div>
          <div className="rf-dark-text" data-reveal>
            <p>
              RF (Radio Frequency) ir radiofrekvences tehnoloģija, kurā elektriskā enerģija audos tiek pārvērsta siltumā.
            </p>
            <p>
              Radiofrekvences strāvai plūstot caur audiem, rodas pretestība, kuras rezultātā veidojas siltums. Ar pareizi
              izvēlētiem iedarbības parametriem notiek kontrolēta mērķa ādas slāņu sasilšana.
            </p>
            <p>
              Termiskā iedarbība ietekmē kolagēna šķiedru struktūru un dermas šūnu aktivitāti. Tā var veicināt esošā
              kolagēna struktūras izmaiņas un tā turpmākās atjaunošanās procesu uzsākšanu.
            </p>
            <p className="rf-highlight">
              Šīs tehnoloģijas būtiska iezīme ir tā, ka efekts neaprobežojas ar siltuma sajūtu seansa laikā. Pēc
              procedūras ādā var turpināties ar kolagēna remodelāciju saistīti procesi, tāpēc ādas blīvuma un elastības
              izmaiņas var kļūt pamanāmākas pakāpeniski, turpmāko nedēļu laikā.
            </p>
          </div>
        </div>
      </section>

      <section className="v2-sec">
        <div className="v2-wrap">
          <div className="v2-head rf-head" data-reveal>
            <p className="v2-label">Trīs zonas</p>
            <h2>Kāpēc ir svarīgi apstrādāt seju, kaklu un dekoltē kopā?</h2>
            <p className="v2-muted">
              Seja, kakls un dekoltē veido vienotu estētisko zonu. Tomēr āda šajās zonās atšķiras pēc biezuma, blīvuma
              un anatomiskās uzbūves.
            </p>
          </div>
          <ol className="rf-zones">
            {zones.map(([name, text], i) => (
              <li key={name} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <Photo className="rf-zone-photo" src={ZONE_IMG[i]} alt={`RF liftings: ${name}`} width={700} height={700} sizes="(max-width: 720px) 70vw, 380px" />
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="rf-zones-foot" data-reveal>
            <p>
              Ja uzmanība tiek pievērsta tikai sejai, kontrasts starp sejas ādas un blakus esošo zonu stāvokli var kļūt
              pamanāmāks.
            </p>
            <p>
              <strong>
                Kompleksais RF liftings ļauj secīgi strādāt ar visām trim zonām viena seansa laikā, ņemot vērā to
                anatomiskās īpatnības un ādas individuālās vajadzības.
              </strong>
            </p>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft">
        <div className="v2-wrap rf-device">
          <figure className="rf-device-photo" data-reveal>
            <Photo src={DEVICE_IMG} alt="Alvi Prague PX-7000 aparāts EPIL_TON Rīga" />
          </figure>
          <div data-reveal>
            <p className="v2-label">Aprīkojums</p>
            <h2>Aparāta RF liftings EPIL_TON Rīga</h2>
            <p className="v2-muted">
              Procedūras veikšanai mēs izmantojam profesionālu daudzfunkcionālu aparātu{" "}
              <strong>Alvi Prague PX-7000</strong>.
            </p>
            <p className="v2-muted">
              Aparāts ir aprīkots ar RF manipulām ar dažādu elektrodu skaitu, kas paredzētas radiofrekvences iedarbībai.
              Elektrodu konfigurācija nosaka enerģijas sadalījuma īpatnības starp tiem.
            </p>
            <p className="v2-muted">
              Procedūras laikā tiek izmantota atbilstoša RF manipula, bet iedarbības parametrus speciāliste izvēlas,
              ņemot vērā apstrādājamo zonu, ādas stāvokli un individuālo panesamību.
            </p>
            <p className="v2-callout">
              Darbs tiek veikts secīgi: no sejas uz kaklu un dekoltē. Īpaša uzmanība tiek pievērsta apstrādes
              vienmērīgumam un pastāvīgai klienta sajūtu un ādas reakcijas kontrolei.
            </p>
          </div>
        </div>
        <RfVacuum lang="lv" />
      </section>

      <section className="v2-sec" id="etapy">
        <div className="v2-wrap rf-steps-layout">
          <div className="rf-steps-head" data-reveal>
            <p className="v2-label">Posmi</p>
            <h2>Kā notiek procedūra?</h2>
            <BookBtn slug="rf-lifting" lang="lv" variant="outline">Pierakstīties procedūrai</BookBtn>
            <figure className="v2-video rf-steps-video">
              <video
                src={`${IMG}/process.mp4`}
                poster={optimizedPhoto(`${IMG}/process-poster.jpg`, 640)}
                data-autoplay
                muted
                loop
                playsInline
                preload="none"
                aria-label="RF liftinga procedūras video"
              />
            </figure>
          </div>
          <ol className="v2-steps v2-steps-v">
            {steps.map(([title, text], i) => (
              <li key={title} data-reveal className={i === 2 ? "is-key" : ""} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="v2-step-dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="rezultat">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label">Rezultāts</p>
            <h2>Kādas izmaiņas var sagaidīt pēc RF liftinga?</h2>
            <p className="v2-muted">
              RF liftings ir vērsts uz ādas kvalitātes uzlabošanu, tāpēc tā rezultāts jāvērtē ne tikai pēc tūlītējām
              vizuālām izmaiņām, bet arī pēc ādas stāvokļa dinamikas turpmākajās nedēļās.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">
              Atkarībā no ādas sākotnējā stāvokļa un individuālās reakcijas uz iedarbību var sagaidīt:
            </p>
            <ul className="v2-pain-grid rf-list">
              {expect.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="v2-fine">
              Dažas izmaiņas var būt pamanāmas drīz pēc procedūras, taču kolagēna remodelācijas procesi attīstās
              pakāpeniski, un galīgā rezultāta novērtēšanai nepieciešams laiks.
            </p>
            <p className="v2-callout">
              Jāņem vērā, ka RF liftings nenovērš izteiktu ādas pārpalikumu un nav alternatīva ķirurģiskam liftingam
              ievērojamas ptozes gadījumā.
            </p>
          </div>
        </div>
        <ProcedureReviews slug="rf-lifting" lang="lv" />
      </section>

      <section className="v2-sec">
        <div className="v2-wrap v2-pain">
          <div data-reveal>
            <p className="v2-label">Indikācijas</p>
            <h2>Kam procedūra var būt piemērota?</h2>
            <p className="v2-muted">
              Procedūra var būt aktuāla gan parādoties pirmajām novecošanās pazīmēm, gan kā daļa no nobriedušas ādas
              kompleksās kopšanas.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">
              RF liftingu sejai, kaklam un dekoltē var apsvērt šādu estētisko vajadzību gadījumā:
            </p>
            <ul className="v2-pain-grid">
              {suitable.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="ogranicheniya">
        <div className="v2-wrap">
          <div className="rf-limits" data-reveal>
            <div className="rf-limits-icon" aria-hidden="true">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h2>Ieteikumi un ierobežojumi</h2>
              <p>
                Pirms procedūras tiek novērtēts ādas stāvoklis un precizēta informācija par klienta veselības stāvokli.
              </p>
              <p>
                RF liftings netiek veikts kontrindikāciju gadījumā, tostarp grūtniecības laikā, ja ir elektrokardiostimulators
                vai citas elektroniskas implantējamas ierīces, onkoloģisku slimību, aktīvu infekciju un iekaisumu
                apstrādes zonā, ādas bojājumu gadījumā, kā arī citos stāvokļos, kas ierobežo radiofrekvences iedarbības
                pielietošanu.
              </p>
              <p>
                Ja ir metāla implanti, hroniskas slimības, jutības traucējumi vai citas medicīniskas īpatnības, procedūras
                veikšanas iespēja tiek noteikta individuāli, ņemot vērā ražotāja instrukciju.
              </p>
              <p>
                Pēc procedūras ieteicama saudzīga ādas kopšana un saules aizsarglīdzekļa lietošana (vismaz SPF30).
              </p>
            </div>
          </div>
        </div>
      </section>

      <OtherProcedures slug="rf-lifting" lang="lv" />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner rf-final" data-reveal>
          <div>
            <h2>Rūpes par ādas kvalitāti sākas ar pareizu pieeju</h2>
            <p>
              RF liftings sejai, kaklam un dekoltē EPIL_TON Rīga ir kompleksa aparātprocedūra tiem, kuri vēlas pievērst
              uzmanību ne tikai ādas izskatam, bet arī tās strukturālajām izmaiņām.
            </p>
            <p>
              Mēs uzsveram individuālu parametru izvēli, secīgu visu trīs zonu apstrādi un reālistisku pieeju
              sagaidāmajam rezultātam.
            </p>
            <p className="rf-final-cta">
              Pierakstieties uz RF liftingu sejai, kaklam un dekoltē un dāviniet savai ādai profesionālu kopšanu.
            </p>
          </div>
          <BookBtn slug="rf-lifting" lang="lv" variant="light">Pierakstīties procedūrai</BookBtn>
        </div>
      </section>

      <LandingFooter slug="rf-lifting" lang="lv" />
    </main>
  );
}
