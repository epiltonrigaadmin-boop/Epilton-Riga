import type { Metadata } from "next";
import { LaserPage, LASER_SLUG, type LaserCopy } from "@/components/procedures/LaserPage";
import { pageMetadata } from "@/lib/seo";
import { loadProcedurePrices } from "@/lib/procedurePrices";

export const metadata: Metadata = pageMetadata({
  lang: "lv",
  path: `procedury/${LASER_SLUG}`,
  title: "Lāzerepilācija Rīgā — gluda āda uz ilgu laiku | EPIL_TON Rīga",
  description:
    "Lāzerepilācija ar diodes lāzeru EPIL_TON Rīga: ātri, komfortabli, bez atjaunošanās perioda. Kurss 8–12 procedūras. Kurzemes prospekts 15b, Rīga.",
  image: "/images/og/lazerepilacija.jpg",
});

const t: LaserCopy = {
  nav: [
    ["chto-eto", "Par procedūru"],
    ["komu", "Kam piemērota"],
    ["etapy", "Kā notiek"],
    ["podgotovka", "Sagatavošanās un kopšana"],
  ],
  tags: ["Diodes lāzers", "Komfortabla procedūra", "Bez atjaunošanās perioda", "Ilgstošs rezultāts"],
  title: "Lāzerepilācija",
  titleEm: "gluda āda uz ilgu laiku",
  lead: "Aizmirstiet par skuvekli, kairinājumu un ieaugušiem matiņiem. Lāzerepilācija EPIL_TON Rīga ir mūsdienīgs veids, kā atbrīvoties no nevēlamiem matiņiem un saglabāt ādu gludu ilgu laiku.",
  lead2:
    "Procedūra tiek veikta ar diodes lāzeru, notiek ātri un komfortabli un neprasa atjaunošanos — pēc seansa uzreiz varat atgriezties pie ierastajām gaitām.",
  book: "Pierakstīties procedūrai",
  proof: [
    ["8–12", "procedūras kursā"],
    ["0", "dienu atjaunošanās"],
    ["Diode", "lāzers ar dzesēšanu"],
  ],
  heroAlt: "Lāzerepilācija ar diodes lāzeru EPIL_TON Rīga",
  heroTag: ["Pieraksts ir atvērts", "Kurzemes prospekts 15b, Rīga"],
  whatLabel: "Par procedūru",
  whatTitle: "Kas ir lāzerepilācija?",
  what: [
    "Lāzerepilācija ir aparāta procedūra matiņu noņemšanai. Lāzera stars iedarbojas uz pigmentu (melanīnu) matiņā un uzsilda matiņa sīpoliņu, pēc kā folikuls zaudē spēju izaudzēt jaunu matiņu. Apkārtējā āda netiek bojāta.",
    "Mēs strādājam ar diodes lāzeru — mūsdienīgu un pārbaudītu matiņu noņemšanas metodi, kas piemērota lielākajai daļai ādas tipu. Dzesēšana padara procedūru komfortablu pat jutīgās zonās.",
  ],
  whatCallout:
    "Atšķirībā no skūšanas, krēma vai vaska lāzers iedarbojas nevis uz pašu matiņu, bet uz tā sīpoliņu — tāpēc rezultāts saglabājas ilgi.",
  whatNote:
    "Lāzers vislabāk darbojas ar tumšiem un tumši brūniem matiņiem. Gaišie, rudie un sirmie matiņi satur maz pigmenta, tāpēc uz tiem procedūra ir mazāk efektīva — to meistare pārrunā konsultācijā.",
  processAlt: "Lāzerepilācijas veikšana",
  benefitsLabel: "Priekšrocības",
  benefitsTitle: "Kādas priekšrocības sniedz procedūra?",
  benefits: [
    ["Ilgstošs rezultāts", "Pēc kursa matiņi pārstāj augt vai kļūst ievērojami plānāki un gaišāki."],
    ["Bez kairinājuma", "Nav griezumu, apsārtuma pēc skuvekļa un ieaugušu matiņu problēmas."],
    ["Ātri", "Nelielas zonas tiek apstrādātas dažās minūtēs."],
    ["Komfortabli", "Dzesēšana mazina nepatīkamās sajūtas procedūras laikā."],
    ["Bez atjaunošanās perioda", "Pēc procedūras uzreiz varat atgriezties pie saviem darbiem."],
  ],
  forLabel: "Indikācijas",
  forTitle: "Kam piemērota lāzerepilācija?",
  forIntro: "Procedūra var būt piemērota tiem, kuri:",
  forList: [
    "ir noguruši no pastāvīgas skūšanās",
    "saskaras ar kairinājumu pēc skuvekļa vai vaska",
    "cieš no ieaugušiem matiņiem",
    "vēlas gludu ādu bez liekām rūpēm",
    "novērtē savu laiku un vēlas ilgstošu rezultātu",
    "gatavojas atvaļinājumam, vasarai vai svarīgam notikumam",
  ],
  stepsLabel: "Posmi",
  stepsTitle: "Kā notiek procedūra?",
  steps: [
    ["Konsultācija", "Meistare novērtē ādas un matiņu tipu, precizē kontrindikācijas un izvēlas lāzera parametrus."],
    ["Ādas sagatavošana", "Zona tiek attīrīta. Matiņiem jābūt noskūtiem iepriekš — 12–24 stundas pirms vizītes."],
    [
      "Lāzerepilācijas veikšana",
      "Meistare secīgi apstrādā zonu. Jūtams viegls siltums vai tirpšana, bet dzesēšana padara procedūru komfortablu.",
    ],
    ["Noslēguma kopšana", "Uz ādas tiek uzklāts nomierinošs līdzeklis, un meistare sniedz ieteikumus kopšanai pēc procedūras."],
  ],
  resultLabel: "Rezultāts",
  resultTitle: "Procedūras rezultāts",
  result: [
    "Jau pēc pirmajām procedūrām matiņi aug lēnāk, kļūst plānāki un gaišāki. Pēc pilna kursa āda saglabājas gluda ilgu laiku.",
    "Matiņi aug ciklos, un lāzers iedarbojas tikai uz tiem, kas atrodas aktīvajā augšanas fāzē. Tāpēc noturīgam rezultātam nepieciešams procedūru kurss.",
  ],
  resultFine:
    "Rezultāts ir individuāls un atkarīgs no ādas un matiņu tipa, zonas, hormonālā fona un procedūru regularitātes.",
  baLabel: "Pirms un pēc",
  baLabels: ["Pirms", "Pēc"],
  baFine: "Pavelciet slīdni, lai salīdzinātu. Rezultāti ir individuāli un var atšķirties.",
  courseLabel: "Kurss",
  courseTitle: "Cik procedūras ieteicams veikt?",
  oneTitle: "Viena procedūra",
  oneText: "Viena procedūra būs piemērota, lai iepazītos ar lāzerepilāciju, novērtētu sajūtas un pirmās izmaiņas.",
  courseCardTitle: "Kurss 8–12 procedūras",
  courseText:
    "Noturīgam rezultātam ieteicams 8–12 procedūru kurss. Pirmās trīs procedūras tiek veiktas reizi mēnesī, pēc tam intervāls pakāpeniski palielinās — matiņi aug arvien lēnāk un retāk, un nākt jāsāk arvien retāk. Precīzu procedūru skaitu un grafiku meistare izvēlas individuāli konsultācijā.",
  careLabel: "Ieteikumi",
  careTitle: "Sagatavošanās un kopšana pēc procedūras",
  beforeTitle: "Pirms procedūras",
  beforeList: [
    "noskujiet zonu 12–24 stundas pirms vizītes",
    "3–4 nedēļas neizmantojiet vasku, cukura pastu un pinceti",
    "2 nedēļas izvairieties no sauļošanās un solārija, neizmantojiet paštonējošos līdzekļus",
    "procedūras dienā neuzklājiet uz zonas krēmu, dezodorantu un kosmētiku",
  ],
  afterTitle: "Pēc procedūras",
  afterList: [
    "2 nedēļas izvairieties no saules un solārija, lietojiet SPF",
    "1–2 dienas neapmeklējiet pirti, saunu un baseinu",
    "starp procedūrām noņemiet matiņus tikai skujot",
  ],
  limitsTitle: "Kontrindikācijas",
  limitsText:
    "Procedūra netiek veikta grūtniecības un zīdīšanas laikā, svaiga iedeguma, iekaisumu un ādas bojājumu gadījumā apstrādes zonā, onkoloģisku slimību gadījumā un lietojot medikamentus, kas paaugstina jutību pret gaismu. Pirms procedūras meistare veic konsultāciju.",
  finalTitle: "Aizmirstiet par skuvekli, kairinājumu un ieaugušiem matiņiem",
  finalText: "EPIL_TON Rīga · Kurzemes prospekts 15b, Rīga",
};

export const revalidate = 300;

export default async function Page() {
  const prices = await loadProcedurePrices("lazerepilacija", "lv");
  return <LaserPage lang="lv" t={t} prices={prices} />;
}
