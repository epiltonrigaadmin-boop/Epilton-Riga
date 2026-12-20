import type { Metadata } from "next";
import { VelaPage, VELA_SLUG, type VelaCopy } from "@/components/procedures/VelaPage";
import { pageMetadata } from "@/lib/seo";
import { loadProcedurePrices } from "@/lib/procedurePrices";

export const metadata: Metadata = pageMetadata({
  lang: "lv",
  path: `procedury/${VELA_SLUG}`,
  title: "VelaShape V-NINE Rīgā: ķermeņa masāža ar vakuumu, RF un infrasarkano starojumu | EPIL_TON Rīga",
  description:
    "Ķermeņa aparātmasāža VelaShape V-NINE: vakuums, rullīši, RF un infrasarkanais starojums. Darbs ar celulītu, ādas elastību un ķermeņa kontūrām. Kurzemes prospekts 15b, Rīga.",
  image: "/images/og/velashape-v-nine.jpg",
});

const t: VelaCopy = {
  nav: [
    ["tehnologii", "Tehnoloģijas"],
    ["rezultat", "Rezultāts"],
    ["etapy", "Kā notiek"],
    ["protivopokazaniya", "Kontrindikācijas"],
  ],
  kicker: "Vakuums · Rullīši · RF · Infrasarkanais starojums",
  title: "VelaShape V‑NINE",
  titleEm: "ķermeņa aparātmasāža ar vakuumu, RF un infrasarkano starojumu",
  lead: "VelaShape V-NINE ir aparāts ķermeņa estētiskajai korekcijai, kas apvieno četras tehnoloģijas: vakuuma masāžu, rullīšu mehānisko iedarbību, radiofrekvences enerģiju (RF) un infrasarkano starojumu (IR).",
  lead2:
    "Procedūras galvenā īpatnība ir vienlaicīga mehāniskā un termiskā iedarbība uz audiem. Šo apvienojumu izmanto ādas kvalitātes uzlabošanai, celulīta izteiktības mazināšanai un ķermeņa kontūru korekcijai.",
  book: "Pierakstīties procedūrai",
  proof: [
    ["4", "tehnoloģijas vienā procedūrā"],
    ["RF + IR", "audu sasilšana"],
    ["V-NINE", "VelaShape aparāts"],
  ],
  heroAlt: "Ķermeņa aparātmasāža VelaShape V-NINE EPIL_TON Rīga",
  heroTag: ["Pieraksts ir atvērts", "Kurzemes prospekts 15b, Rīga"],
  techLabel: "Tehnoloģijas",
  techTitle: "Kā darbojas VelaShape V‑NINE?",
  tech: [
    {
      title: "Vakuuma masāža",
      text: "Vakuums rada negatīvu spiedienu, satverot un paceļot ādu kopā ar virspusējiem audiem. Tas nodrošina mehānisku stimulāciju, veicina vietējās mikrocirkulācijas pastiprināšanos un var palīdzēt mazināt tūskas izteiktību.",
    },
    {
      title: "Mehāniskie rullīši",
      text: "Rullīši veic ar vakuumu satverto audu mīcīšanu. Šāda iedarbība palīdz stimulēt mikrocirkulāciju, mehāniski apstrādāt zonas ar celulīta izpausmēm un uzlabot ādas vizuālo gludumu.",
    },
    {
      title: "RF liftings",
      text: "Radiofrekvences enerģija audos pārvēršas siltumā. Kontrolēta sasilšana iedarbojas uz dermas kolagēna struktūrām, veicinot to turpmākos remodelācijas procesus. Tas var uzlabot ādas elastību un blīvumu.",
    },
    {
      title: "Infrasarkanais starojums (IR)",
      text: "Infrasarkanā enerģija, audiem to absorbējot, pārvēršas siltumā. Tā papildina RF iedarbību, nodrošinot papildu sasilšanu ādas virspusējiem slāņiem un zemādas audiem.",
    },
  ],
  galleryAlt: ["VelaShape manipula ar infrasarkano starojumu", "VelaShape procedūra augšstilba zonā", "VelaShape procedūra sānu zonā"],
  videoAlt: "VelaShape V-NINE procedūras video",
  comboLabel: "Tehnoloģiju apvienojums",
  comboTitle: "Kāda ir tehnoloģiju apvienojuma priekšrocība?",
  comboIntro: "Četras tehnoloģijas darbojas kopā:",
  combo: [
    "Vakuums satver un paceļ audus.",
    "Rullīši nodrošina mehānisku mīcīšanu.",
    "RF ar kontrolētas sasilšanas palīdzību iedarbojas uz kolagēna struktūrām.",
    "Infrasarkanais starojums papildina termisko iedarbību.",
  ],
  comboOutro:
    "Tādējādi procedūra apvieno intensīvu mehānisko masāžu ar audu radiofrekvences un infrasarkano sasilšanu. Tas atšķir VelaShape no parastas vakuuma vai manuālās masāžas.",
  resultLabel: "Rezultāts",
  resultTitle: "Kādu rezultātu sagaidīt?",
  resultIntro: "Procedūra var veicināt:",
  results: [
    "celulīta izteiktības mazināšanos",
    "ādas gluduma un reljefa uzlabošanos",
    "ādas elastības un stingrības palielināšanos",
    "ļenganuma vizuālo izpausmju mazināšanos",
    "īslaicīgu tūskas izteiktības mazināšanos",
    "ķermeņa kontūru izskata uzlabošanos",
  ],
  resultNote:
    "VelaShape ir paredzēts atsevišķu ķermeņa zonu estētiskai korekcijai, nevis vispārējai tievēšanai vai aptaukošanās ārstēšanai. Rezultāti ir individuāli un atkarīgi no audu sākotnējā stāvokļa un procedūru regularitātes.",
  stepsLabel: "Procedūra",
  stepsTitle: "Kā notiek procedūra?",
  steps: [
    "Masāžas laikā manipula secīgi pārvietojas pa apstrādājamo zonu. Vakuums satver audus, rullīši veic masāžu, bet RF un infrasarkanais starojums nodrošina sasilšanu.",
    "Procedūru ilgums un skaits tiek noteikts individuāli, ņemot vērā apstrādājamās zonas un estētiskos mērķus.",
  ],
  stepsCallout:
    "Klients sajūt audu ievilkšanu, mehānisku mīcīšanu un siltumu. Intensitāte tiek pielāgota individuāli, lai procedūra būtu komfortabla.",
  limitsTitle: "Kontrindikācijas",
  limits: [
    "Galvenās kontrindikācijas ir grūtniecība, onkoloģiskas slimības, trombozes, izteikti asinsvadu traucējumi, asins recēšanas traucējumi, akūti iekaisuma un infekcijas stāvokļi, ādas bojājumi apstrādes zonā, elektrokardiostimulators un citas elektroniskas implantējamas ierīces.",
    "Papildu ierobežojumi var būt saistīti ar hroniskām slimībām un individuālām veselības īpatnībām. Pirms procedūras speciāliste precizē anamnēzi un novērtē aparātmasāžas veikšanas iespēju.",
  ],
  finalTitle: "Ķermeņa aparātmasāža VelaShape V‑NINE",
  finalText: "EPIL_TON Rīga · Kurzemes prospekts 15b, Rīga",
};

export const revalidate = 300;

export default async function Page() {
  const prices = await loadProcedurePrices("velashape-v-nine", "lv");
  return <VelaPage lang="lv" t={t} prices={prices} />;
}
