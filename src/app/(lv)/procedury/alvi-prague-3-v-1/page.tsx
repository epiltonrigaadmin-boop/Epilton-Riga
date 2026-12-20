import type { Metadata } from "next";
import { AlviPage, ALVI_SLUG, type AlviCopy } from "@/components/procedures/AlviPage";
import { pageMetadata } from "@/lib/seo";
import { loadProcedurePrices } from "@/lib/procedurePrices";

export const metadata: Metadata = pageMetadata({
  lang: "lv",
  path: `procedury/${ALVI_SLUG}`,
  title: "Alvi Prague aparātmasāža ķermenim 3 vienā: vakuums, RF un kavitācija | EPIL_TON Rīga",
  description:
    "Kompleksā ķermeņa aparātmasāža ar Alvi Prague PX-7000 Rīgā: vakuuma masāža, RF liftings un ultraskaņas kavitācija. 60 minūtes. Kurzemes prospekts 15b.",
  image: "/images/og/alvi-prague-3-v-1.jpg",
});

const t: AlviCopy = {
  nav: [
    ["tehnologii", "Tehnoloģijas"],
    ["etapy", "Kā notiek"],
    ["rezultat", "Rezultāts"],
    ["protivopokazaniya", "Kontrindikācijas"],
  ],
  kicker: "Vakuums · RF liftings · Kavitācija",
  title: "Alvi Prague ķermeņa aparātmasāža 3 vienā",
  titleEm: "vakuums, RF liftings un kavitācija",
  lead: "Kompleksā aparātmasāža ar Alvi Prague PX-7000 3 vienā ir procedūra darbam ar ādas kvalitāti, tās elastību un figūras lokālajām estētiskajām īpatnībām. Procedūras pamatā ir vairāku tehnoloģiju apvienojums: vakuuma masāža, radiofrekvences iedarbība (RF) un ultraskaņas kavitācija.",
  lead2:
    "Katra no šīm tehnoloģijām risina savu uzdevumu, bet to apvienojums ļauj izvēlēties programmu, ņemot vērā ķermeņa īpatnības un vēlamo estētisko rezultātu.",
  book: "Pierakstīties procedūrai",
  proof: [
    ["3", "tehnoloģijas vienā procedūrā"],
    ["60", "minūtes"],
    ["PX-7000", "Alvi Prague aparāts"],
  ],
  heroAlt: "Alvi Prague aparātmasāža 3 vienā EPIL_TON Rīga",
  heroTag: ["Pieraksts ir atvērts", "Kurzemes prospekts 15b, Rīga"],
  galleryAlt: [
    "Alvi Prague PX-7000 aparāts EPIL_TON Rīga",
    "Alvi Prague aparāta vakuuma manipulas",
    "Augšstilba zonas aparātmasāža",
    "Kāju aparātmasāža",
  ],
  creamAlt: "Krēma uzklāšana pirms aparātmasāžas",
  videoAlt: "Alvi Prague PX-7000 aparāta iestatīšana",
  techLabel: "Tehnoloģijas",
  techTitle: "Kā darbojas aparāts?",
  tech: [
    {
      title: "Vakuuma masāža",
      text: [
        "Vakuuma manipula rada negatīvu spiedienu, kura dēļ āda un virspusējie audi tiek ievilkti uzgalī. Manipulai pārvietojoties, notiek mehāniska iedarbība uz audiem, kas atgādina intensīvu masāžu.",
        "Šāda stimulācija veicina īslaicīgu vietējās mikrocirkulācijas pastiprināšanos un var palīdzēt mazināt tūskas izteiktību. Vakuuma masāža tiek izmantota arī ādas ar celulīta izpausmēm izskata uzlabošanai un tās vizuālā gluduma palielināšanai.",
      ],
    },
    {
      title: "RF liftings (radiofrekvences iedarbība)",
      text: [
        "RF tehnoloģija izmanto radiofrekvences enerģiju, kas audos pārvēršas siltumā. Kontrolēta sasilšana iedarbojas uz dermas un zemādas audu kolagēna struktūrām, veicinot to turpmākās remodelācijas procesus.",
        "Rezultātā procedūru kurss var veicināt ādas elastības un blīvuma uzlabošanos, kā arī gludāku un savilktāku apstrādāto zonu izskatu.",
      ],
    },
    {
      title: "Ultraskaņas kavitācija",
      text: [
        "Kavitācija ir lokālu tauku nogulsnējumu aparātkorekcijas metode, kurā izmanto zemas frekvences ultraskaņu.",
        "Procedūras laikā ultraskaņas viļņi rada mehānisku iedarbību zemādas taukaudos. Pie noteiktiem iedarbības parametriem rodas kavitācijas procesi, kas var izraisīt tauku šūnu — adipocītu — membrānu bojājumus.",
        "Rezultātā šūnās esošie lipīdi, tostarp triglicerīdi, izdalās starpšūnu telpā. Pēc tam izdalītie lipīdi pakāpeniski tiek pārstrādāti organismā un transportēti, izmantojot dabiskos vielmaiņas, limfātiskos un asinsrites ceļus.",
        "Tādējādi kavitācija ir vērsta uz lokālu tauku nogulsnējumu samazināšanu un ķermeņa kontūru korekciju bez ķirurģiskas iejaukšanās.",
      ],
      note: "Svarīgi saprast, ka kavitācija ir paredzēta darbam ar atsevišķām problēmzonām. Tā nav vispārējas tievēšanas metode un neaizstāj sabalansētu uzturu, fizisko aktivitāti vai aptaukošanās medicīnisku ārstēšanu.",
    },
  ],
  creamLabel: "Kopšana",
  creamTitle: "Profesionāla kopšana RF procedūras laikā — SkinClinic Radiofrequency Cream",
  cream: [
    "RF apstrādei mēs izmantojam profesionālu krēmu SkinClinic Radiofrequency Cream, kas izstrādāts īpaši lietošanai ar radiofrekvences un vakuuma terapijas aparātiem. Tas ir piemērots sejas un ķermeņa ādas kopšanai.",
    "Formula satur 12 aktīvās sastāvdaļas, kas papildina aparātprocedūru ar mitrinošu, mīkstinošu, nomierinošu un kopjošu iedarbību.",
  ],
  creamSummary: "Krēma galvenās sastāvdaļas",
  creamIngredients: [
    ["DMAE (dimetilaminoetanols)", "sastāvdaļa, ko kosmētikā izmanto tonusu zaudējušas ādas kopšanai. Palīdz uzturēt savilktāku un elastīgāku ādas izskatu."],
    ["Kolagēns un elastīns", "olbaltumvielu sastāvdaļas, kas palīdz uzturēt ādas virsmas mitrumu, gludumu un elastību. Uzklājot ārīgi, tās galvenokārt darbojas kā kopjošas un plēvi veidojošas sastāvdaļas, nevis tieši atjauno dermas kolagēna karkasu."],
    ["Pantenols", "provitamīns B5, kas veicina ādas mitrināšanu, mīkstināšanu un aizsargbarjeras uzturēšanu, palīdz mazināt sausuma un diskomforta sajūtu."],
    ["Āzijas centella", "augu ekstrakts, kas pazīstams ar nomierinošām un kopjošām īpašībām. Kosmētikā tiek izmantots ādas komfortabla stāvokļa uzturēšanai."],
    ["Žeņšeņs, efeja un mimoza", "augu sastāvdaļas ar kopjošām un antioksidantu īpašībām, kas papildina formulu."],
    ["Auzas", "palīdz mīkstināt un nomierināt ādu, īpaši, ja tā ir sausa un jutīga."],
    ["Glicerīns un urīnviela", "mitrinošas sastāvdaļas, kas palīdz noturēt ūdeni ādas raga slānī un uzturēt tās maigumu."],
    ["Saldo mandeļu eļļa", "mīkstina ādu, mazina sausuma sajūtu un palīdz uzturēt tās komfortu procedūras laikā."],
  ],
  creamOutro:
    "Tādējādi krēms veic divas svarīgas funkcijas: nodrošina piemērotu kosmētisko vidi RF manipulas darbam un vienlaikus kopj ādu procedūras laikā. Tā mitrinošās un mīkstinošās sastāvdaļas palīdz uzturēt ādas komfortu, bet papildu kopjošās sastāvdaļas papildina aparāta tehnoloģijas iedarbību.",
  creamNote:
    "Svarīgi: RF liftinga galveno efektu nodrošina aparāta radiofrekvences iedarbība. Krēms papildina procedūru ar kosmētisku kopšanu, bet neaizstāj un automātiski nepastiprina RF enerģijas iedarbību.",
  knowLabel: "Svarīgi zināt",
  knowTitle: "Pirms procedūras",
  know: [
    {
      title: "Kam piemērota kavitācija?",
      text: [
        "Kavitācija nav piemērota visiem. Šī procedūra ir paredzēta darbam ar lokāliem tauku nogulsnējumiem un paredz pietiekamu zemādas taukaudu slāni apstrādājamajā zonā.",
        "Ja tauku slānis ir pārāk plāns, procedūras veikšana var nebūt lietderīga: kļūst grūtāk nodrošināt iedarbību galvenokārt uz taukaudiem un izvairīties no nevēlamas iedarbības uz dziļāk esošajām struktūrām. Nepareizi izvēlēta zona vai iedarbības parametri var arī palielināt apkārtējo audu bojājumu risku.",
        "Tāpēc pirms procedūras speciāliste novērtē zemādas tauku slāņa biezumu, anatomijas īpatnības un apstrādājamās zonas stāvokli.",
        "Kavitācija netiek veikta zonās, kur nav pietiekami daudz taukaudu drošai apstrādei. Lēmums par procedūras iespējamību tiek pieņemts individuāli.",
      ],
    },
    {
      title: "Sajūtas procedūras laikā",
      text: [
        "Ultraskaņas kavitācijas laikā klients var periodiski dzirdēt augstfrekvences skaņu, zvanīšanu vai dūkšanu ausīs. Šī sajūta var rasties ultraskaņas iedarbības īpatnību un individuālās skaņas uztveres dēļ.",
        "Daži klienti tai praktiski nepievērš uzmanību, citiem skaņa var šķist neierasta vai nepatīkama. Mēs obligāti brīdinām par šo īpatnību pirms procedūras sākuma.",
        "Ja skaņa rada izteiktu diskomfortu, par to nekavējoties jāpaziņo speciālistei, lai viņa varētu novērtēt situāciju, koriģēt iedarbību vai pārtraukt procedūru.",
      ],
    },
  ],
  stepsLabel: "Posmi",
  stepsTitle: "Kā notiek procedūra?",
  duration: "Procedūras ilgums — 60 minūtes",
  stage1Title: "Pirmais posms — 30 minūtes",
  stage1: [
    "Pirmo 30 minūšu laikā tiek veikta kompleksa ķermeņa apstrāde, izmantojot vakuumu un RF iedarbību.",
    "RF apstrādes laikā uz ādas tiek uzklāts profesionāls SkinClinic Radiofrequency Cream. Krēma īpašā formula ir piemērota darbam ar radiofrekvences aprīkojumu, nodrošina nepieciešamo manipulas slīdēšanu un papildina procedūru ar mitrinošu un kopjošu iedarbību.",
    "Vakuums nodrošina audu mehānisku stimulāciju, bet radiofrekvences enerģija — kontrolētu sasilšanu.",
  ],
  stage2Title: "Otrais posms — 30 minūtes",
  stage2Intro:
    "Otrajā posmā speciāliste izvēlas vienu no divām tehnoloģijām atkarībā no figūras īpatnībām un klienta mērķiem:",
  stage2Options: [
    ["Ultraskaņas kavitācija", "lokālam darbam ar problēmzonām, kur ir izteikti tauku nogulsnējumi un pietiekams zemādas taukaudu biezums."],
    ["Papildu RF liftings", "zonām, kurās prioritāte ir ādas elastības un blīvuma uzlabošana."],
  ],
  stage2Outro:
    "Šāda pieeja ļauj pielāgot procedūru individuālajām īpatnībām un neizmantot visas tehnoloģijas vienlaikus bez nepieciešamības.",
  resultLabel: "Rezultāts",
  resultTitle: "Kādu rezultātu var sagaidīt?",
  resultIntro:
    "Atkarībā no organisma individuālajām īpatnībām, ādas sākotnējā stāvokļa un izvēlētās programmas procedūra var veicināt:",
  results: [
    "ādas izskata un gluduma uzlabošanos",
    "celulīta izpausmju mazināšanos",
    "ādas elastības un blīvuma uzlabošanos",
    "lokālu tauku nogulsnējumu samazināšanos, izmantojot kavitāciju",
    "skaidrāku apstrādāto zonu vizuālo kontūru",
    "īslaicīgu tūskas izteiktības mazināšanos",
  ],
  resultFine:
    "Rezultāts ir atkarīgs no sākotnējiem datiem, audu individuālās reakcijas un procedūru regularitātes. Efekta sasniegšanai un uzturēšanai var būt nepieciešams kurss, ko speciāliste izvēlas individuāli.",
  resultNote:
    "Svarīgi: procedūra ir vērsta uz atsevišķu ķermeņa zonu estētisku korekciju. Tā nav paredzēta vispārējai svara samazināšanai, aptaukošanās ārstēšanai vai garantētai apjomu samazināšanai par noteiktu centimetru skaitu.",
  limitsTitle: "Kontrindikācijas",
  limits: [
    "Procedūra var būt kontrindicēta grūtniecības un zīdīšanas laikā, onkoloģisku slimību, elektrokardiostimulatora un citu elektronisku implantējamu ierīču, asins recēšanas traucējumu, trombožu, izteiktu asinsvadu slimību, akūtu iekaisuma un infekcijas stāvokļu, ādas bojājumu apstrādes zonā, kā arī dažu hronisku slimību gadījumā.",
    "Kavitācijai un RF var būt spēkā papildu ierobežojumi. Pirms procedūras speciāliste precizē veselības stāvokli, kontrindikāciju esamību un nosaka, vai izvēlētā tehnoloģija klientam ir piemērota.",
    "Ja ir šaubas par procedūras drošību, var būt nepieciešama iepriekšēja ārsta konsultācija.",
  ],
  finalTitle: "Vakuums, RF liftings un kavitācija ar Alvi Prague PX-7000",
  finalText: "EPIL_TON Rīga · Kurzemes prospekts 15b, Rīga",
};

export const revalidate = 300;

export default async function Page() {
  const prices = await loadProcedurePrices("alvi-prague-3-v-1", "lv");
  return <AlviPage lang="lv" t={t} prices={prices} />;
}
