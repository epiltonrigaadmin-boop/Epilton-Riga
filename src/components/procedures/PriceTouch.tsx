import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import type { ProcedurePrices } from "@/lib/procedurePrices";
import { localePath, siteUrl } from "@/lib/seo";
import "./prices.css";

const eur = (value: number) => `${Number.isInteger(value) ? value : value.toFixed(2).replace(".", ",")} €`;

const ruPlural = (n: number, one: string, few: string, many: string) =>
  n % 10 === 1 && n % 100 !== 11 ? one : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? few : many;

const ui = {
  ru: {
    from: "от",
    perVisit: "за визит",
    courseFrom: "курс от",
    introShort: "первый визит",
    one: { procedure: "Одна процедура", zone: "Одна зона" },
    course: (n: number) => `Курс ${n} ${ruPlural(n, "визит", "визита", "визитов")}`,
    intro: "Первый визит",
    instead: "вместо",
    book: "Записаться",
    bookCourse: "Записаться на курс",
    h: "ч",
    min: "мин",
  },
  lv: {
    from: "no",
    perVisit: "par vizīti",
    courseFrom: "kurss no",
    introShort: "pirmā vizīte",
    one: { procedure: "Viena procedūra", zone: "Viena zona" },
    course: (n: number) => `Kurss: ${n} ${n % 10 === 1 && n % 100 !== 11 ? "vizīte" : "vizītes"}`,
    intro: "Pirmā vizīte",
    instead: "nevis",
    book: "Pierakstīties",
    bookCourse: "Pierakstīties kursam",
    h: "h",
    min: "min",
  },
} as const;

const minutesText = (value: number, lang: Lang) => {
  const t = ui[lang];
  const h = Math.floor(value / 60);
  const m = value % 60;
  return [h ? `${h} ${t.h}` : "", m ? `${m} ${t.min}` : ""].filter(Boolean).join(" ");
};

const durationRange = (min: number | null, max: number | null, lang: Lang) => {
  if (min === null || max === null) return null;
  if (min === max) return minutesText(min, lang);
  if (max < 60) return `${min}–${max} ${ui[lang].min}`;
  return `${minutesText(min, lang)} – ${minutesText(max, lang)}`;
};

export function HeroPriceLine({ prices, lang }: { prices: ProcedurePrices | null; lang: Lang }) {
  if (!prices) return null;
  const t = ui[lang];
  const h = prices.highlight;
  return (
    <p className="pt-hero">
      <span>
        {t.from} <b>{eur(prices.fromPrice)}</b>
      </span>
      {h ? (
        <span className="pt-hero-offer">
          {h.kind === "course" ? `${t.courseFrom} ${eur(h.perVisit)} ${t.perVisit}` : `${t.introShort} ${eur(h.price)}`}
        </span>
      ) : null}
    </p>
  );
}

export function PriceRangeStrip({
  prices,
  lang,
  unit = "procedure",
}: {
  prices: ProcedurePrices | null;
  lang: Lang;
  unit?: "procedure" | "zone";
}) {
  if (!prices) return null;
  const t = ui[lang];
  const { min, max, minMinutes, maxMinutes } = prices.single;
  const duration = durationRange(minMinutes, maxMinutes, lang);
  return (
    <div className="v2-wrap pt-in">
      <div>
        <div className="pt-strip" data-reveal>
          <p>
            <span className="pt-label">{t.one[unit]}</span>
            <b>{min === max ? eur(min) : `${min}–${eur(max)}`}</b>
            {duration ? <span className="pt-muted">· {duration}</span> : null}
          </p>
          <a className="pt-btn" href={prices.booking} target="_blank" rel="noreferrer">
            {t.book}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function PriceOfferStrip({ prices, lang }: { prices: ProcedurePrices | null; lang: Lang }) {
  const h = prices?.highlight;
  if (!h) return null;
  const t = ui[lang];
  const showName = h.kind === "intro" && h.name && !/ознакомит|iepazīšan/i.test(h.name);
  return (
    <div className="v2-wrap pt-in">
      <div>
        <div className="pt-strip pt-offer" data-reveal>
          <p>
            {h.kind === "course" ? (
              <>
                <span className="pt-label">{t.course(h.visits)}</span>
                <b>
                  {eur(h.perVisit)} {t.perVisit}
                </b>
              </>
            ) : (
              <>
                <span className="pt-label">
                  {t.intro}
                  {showName ? `: ${h.name}` : ""}
                </span>
                <b>
                  {eur(h.price)}
                  {h.minutes ? ` · ${minutesText(h.minutes, lang)}` : ""}
                </b>
              </>
            )}
            <span className="pt-tag">−{h.pct}%</span>
            <span className="pt-was">
              {t.instead} {eur(h.was)}
            </span>
          </p>
          <a className="pt-btn" href={h.booking} target="_blank" rel="noreferrer">
            {h.kind === "course" ? t.bookCourse : t.book}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function PriceSchema({
  prices,
  lang,
  slug,
  serviceName,
}: {
  prices: ProcedurePrices | null;
  lang: Lang;
  slug: string;
  serviceName: string;
}) {
  if (!prices) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    url: `${siteUrl}${localePath(lang, `procedury/${slug}`)}`,
    areaServed: "Rīga",
    provider: {
      "@type": "BeautySalon",
      name: "EPIL_TON Rīga",
      url: siteUrl,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kurzemes prospekts 15b",
        addressLocality: "Rīga",
        postalCode: "LV-1067",
        addressCountry: "LV",
      },
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: prices.fromPrice,
      highPrice: prices.highPrice,
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />;
}

export const stickyPrice = (prices: ProcedurePrices | null, lang: Lang) =>
  prices ? `${ui[lang].from} ${eur(prices.fromPrice)}` : null;
