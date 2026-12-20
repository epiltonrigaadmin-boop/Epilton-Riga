import type { Lang } from "@/data/fallbackContent";
import type { SiteContent } from "@/lib/googleSheets";
import { loadGoogleSheetsContent } from "@/lib/googleSheets";

type Row = SiteContent["priceCategories"][number]["items"][number];

export type PriceHighlight =
  | {
      kind: "course";
      visits: number;
      total: number;
      perVisit: number;
      was: number;
      pct: number;
      booking: string;
    }
  | {
      kind: "intro";
      name: string;
      price: number;
      was: number;
      pct: number;
      minutes: number | null;
      booking: string;
    };

export type ProcedurePrices = {
  fromPrice: number;
  highPrice: number;
  single: { min: number; max: number; minMinutes: number | null; maxMinutes: number | null; count: number };
  highlight: PriceHighlight | null;
  booking: string;
};

const SECTION = "__section__:";
const INTRO_CATEGORY = "знакомство с мастером";

const sources: Record<string, { categories: string[]; intro?: RegExp }> = {
  "rf-lifting": { categories: ["vela shape лица", "rf-лифтинг"] },
  "velashape-v-nine": { categories: ["массаж vela shape 5 in 1", "velashape v-nine"], intro: /vela\s*shape/i },
  lazerepilacija: { categories: ["лазерная эпиляция"], intro: /первый визит/i },
  "alvi-prague-3-v-1": { categories: ["alvi prague", "аппаратный массаж alvi prague 3 в 1"] },
  karboksiterapija: { categories: ["карбокситерапия"] },
};

const clean = (value: string) => value.trim().toLowerCase();

const parsePrice = (value: string) => {
  const match = value.replace(",", ".").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
};

const parseMinutes = (value: string) => {
  const hours = value.match(/(\d+)\s*(h|ч)\b/i);
  const minutes = value.match(/(\d+)\s*(min|мин)/i);
  if (!hours && !minutes) return null;
  return (hours ? Number(hours[1]) * 60 : 0) + (minutes ? Number(minutes[1]) : 0);
};

const isSubscription = (row: Row) => /^абонемент/i.test(row[0].trim());
const subscriptionBase = (name: string) =>
  clean(name.replace(/^абонемент:?\s*/i, "").replace(/,\s*\d+\s*посещени\S*\s*$/i, ""));
const visitsOf = (row: Row) => {
  const match = `${row[0]} ${row[3]}`.match(/(\d+)\s*(посещ|apmekl)/i);
  return match ? Number(match[1]) : null;
};

const round = (value: number) => Math.round(value * 100) / 100;

export function buildProcedurePrices(content: SiteContent, slug: string, lang: Lang): ProcedurePrices | null {
  const source = sources[slug];
  if (!source) return null;

  const category = content.priceCategories.find((item) => source.categories.includes(clean(item.ru)));
  const introRows = source.intro
    ? (content.priceCategories.find((item) => clean(item.ru) === INTRO_CATEGORY)?.items ?? []).filter((row) =>
        source.intro!.test(row[0]),
      )
    : [];

  const singles: Row[] = [];
  const subscriptions: Row[] = [];
  let inSection = false;
  for (const row of category?.items ?? []) {
    if (row[0].startsWith(SECTION)) {
      inSection = true;
      continue;
    }
    if (isSubscription(row)) subscriptions.push(row);
    else if (!inSection) singles.push(row);
  }

  const priced = singles
    .map((row) => ({ row, price: parsePrice(row[2]), minutes: parseMinutes(row[3]) }))
    .filter((item): item is { row: Row; price: number; minutes: number | null } => item.price !== null);
  if (!priced.length) return null;

  const prices = priced.map((item) => item.price);
  const minutes = priced.map((item) => item.minutes).filter((m): m is number => m !== null);
  const booking = content.links.booking;

  let highlight: PriceHighlight | null = null;

  const singleByName = new Map(priced.map((item) => [clean(item.row[0]), item.price]));
  for (const row of subscriptions) {
    const total = parsePrice(row[2]);
    const visits = visitsOf(row);
    const was = singleByName.get(subscriptionBase(row[0]));
    if (!total || !visits || !was || was * visits <= total) continue;
    const pct = Math.round(((was * visits - total) / (was * visits)) * 100);
    if (!highlight || pct > highlight.pct) {
      highlight = { kind: "course", visits, total, perVisit: round(total / visits), was, pct, booking: row[4] || booking };
    }
  }

  if (!highlight) {
    for (const row of introRows) {
      const price = parsePrice(row[2]);
      if (!price) continue;
      const rowMinutes = parseMinutes(row[3]);
      const base = clean(row[0].replace(/^первый визит\s*(на\s+)?/i, ""));
      const match =
        priced.find((item) => base.length > 3 && clean(item.row[0]).startsWith(base)) ??
        priced.find((item) => rowMinutes !== null && item.minutes === rowMinutes);
      if (!match || match.price <= price) continue;
      const pct = Math.round(((match.price - price) / match.price) * 100);
      if (!highlight || pct > highlight.pct) {
        const label = (lang === "lv" ? row[1] : row[0]).trim();
        highlight = {
          kind: "intro",
          name: label.replace(/^(первый визит|pirmās apmeklējums|pirmais apmeklējums)\s*(на\s+)?/i, ""),
          price,
          was: match.price,
          pct,
          minutes: rowMinutes,
          booking: row[4] || booking,
        };
      }
    }
  }

  const allPrices = [...prices, ...subscriptions.map((row) => parsePrice(row[2])).filter((p): p is number => p !== null)];

  return {
    fromPrice: Math.min(...prices),
    highPrice: Math.max(...allPrices),
    single: {
      min: Math.min(...prices),
      max: Math.max(...prices),
      minMinutes: minutes.length ? Math.min(...minutes) : null,
      maxMinutes: minutes.length ? Math.max(...minutes) : null,
      count: priced.length,
    },
    highlight,
    booking,
  };
}

export async function loadProcedurePrices(slug: string, lang: Lang) {
  const content = await loadGoogleSheetsContent();
  return buildProcedurePrices(content, slug, lang);
}
