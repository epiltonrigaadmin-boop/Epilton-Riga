import type { Lang } from "@/data/fallbackContent";
import type { SiteContent } from "@/lib/googleSheets";
import { loadGoogleSheetsContent } from "@/lib/googleSheets";

type Row = SiteContent["priceCategories"][number]["items"][number];

export type PriceRow = {
  name: string;
  price: number | null;
  priceText: string;
  duration: string;
  booking: string;
};

export type PriceGroup = { title: string | null; items: PriceRow[] };

export type PriceOffer = PriceRow & {
  kind: "subscription" | "set" | "intro";
  visits: number | null;
  perVisit: number | null;
  saving: number | null;
  savingPct: number | null;
  best: boolean;
  group: string;
  single: number | null;
};

export type ProcedurePrices = {
  groups: PriceGroup[];
  offers: PriceOffer[];
  offersKind: PriceOffer["kind"] | null;
  fromPrice: number | null;
  fromPerVisit: number | null;
  fromOffer: number | null;
  highPrice: number | null;
};

const SECTION = "__section__:";

const sources: Record<string, { categories: string[]; intro?: RegExp }> = {
  "rf-lifting": { categories: ["vela shape лица", "rf-лифтинг"] },
  "velashape-v-nine": {
    categories: ["массаж vela shape 5 in 1", "velashape v-nine"],
    intro: /vela\s*shape/i,
  },
  lazerepilacija: {
    categories: ["лазерная эпиляция"],
    intro: /эпиляц|первый визит/i,
  },
  "alvi-prague-3-v-1": {
    categories: ["alvi prague", "аппаратный массаж alvi prague 3 в 1"],
  },
  karboksiterapija: { categories: ["карбокситерапия"] },
};

const INTRO_CATEGORY = "знакомство с мастером";

const clean = (value: string) => value.trim().toLowerCase();

export const parsePrice = (value: string) => {
  const match = value.replace(",", ".").match(/\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
};

const isSubscription = (row: Row) => /^абонемент/i.test(row[0].trim());

const localDuration = (value: string, lang: Lang) =>
  lang === "ru"
    ? value.replace(/\bmin\b/g, "мин").replace(/\bh\b/g, "ч")
    : value;

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

const toRow = (row: Row, lang: Lang): PriceRow => ({
  name: (lang === "lv" ? row[1] : row[0]).trim() || row[0].trim(),
  price: parsePrice(row[2]),
  priceText: row[2]
    .replace(/\s*EUR\s*$/i, " €")
    .replace(/^from\s+/i, lang === "lv" ? "no " : "от ")
    .trim(),
  duration: localDuration(row[3], lang),
  booking: row[4],
});

const subscriptionBase = (name: string) =>
  clean(
    name
      .replace(/^абонемент:?\s*/i, "")
      .replace(/,\s*\d+\s*посещени\S*\s*$/i, ""),
  );

const visitsOf = (row: Row) => {
  const match = `${row[0]} ${row[3]}`.match(/(\d+)\s*(посещ|apmekl)/i);
  return match ? Number(match[1]) : null;
};

const round = (value: number) => Math.round(value * 100) / 100;

export function buildProcedurePrices(
  content: SiteContent,
  slug: string,
  lang: Lang,
): ProcedurePrices | null {
  const source = sources[slug];
  if (!source) return null;

  const category = content.priceCategories.find((item) =>
    source.categories.includes(clean(item.ru)),
  );
  const intro = source.intro
    ? (
        content.priceCategories.find(
          (item) => clean(item.ru) === INTRO_CATEGORY,
        )?.items ?? []
      ).filter((row) => source.intro!.test(row[0]))
    : [];

  if (!category && !intro.length) return null;

  const groups: PriceGroup[] = [{ title: null, items: [] }];
  const subscriptions: Row[] = [];
  const sets: Row[] = [];
  let inSets = false;

  for (const row of category?.items ?? []) {
    if (row[0].startsWith(SECTION)) {
      const title = row[0].slice(SECTION.length);
      inSets = /комплект/i.test(title);
      if (!inSets && !/абонемент/i.test(title)) {
        groups.push({
          title: (lang === "lv" ? row[1] : row[0]).slice(SECTION.length),
          items: [],
        });
      }
      continue;
    }
    if (isSubscription(row)) subscriptions.push(row);
    else if (inSets) sets.push(row);
    else groups[groups.length - 1].items.push(toRow(row, lang));
  }

  const singlesByName = new Map(
    (category?.items ?? [])
      .filter((row) => !row[0].startsWith(SECTION) && !isSubscription(row))
      .map((row) => [clean(row[0]), row]),
  );

  let offers: PriceOffer[] = [];
  let offersKind: ProcedurePrices["offersKind"] = null;

  if (subscriptions.length) {
    offersKind = "subscription";
    offers = subscriptions.map((row) => {
      const base = toRow(row, lang);
      const visits = visitsOf(row);
      const single = parsePrice(
        singlesByName.get(subscriptionBase(row[0]))?.[2] ?? "",
      );
      const perVisit = base.price && visits ? round(base.price / visits) : null;
      const saving =
        base.price && visits && single
          ? round(single * visits - base.price)
          : null;
      return {
        ...base,
        name: capitalize(
          base.name
            .replace(/^(abonements|абонемент):?\s*/i, "")
            .replace(/,\s*\d+\s*(посещени|apmeklējum)\S*\s*$/i, ""),
        ),
        group: subscriptionBase(row[0]),
        single,
        kind: "subscription" as const,
        visits,
        perVisit,
        saving: saving && saving > 0 ? saving : null,
        savingPct:
          saving && saving > 0 && single && visits
            ? Math.round((saving / (single * visits)) * 100)
            : null,
        best: false,
      };
    });
    const best = offers.reduce<PriceOffer | null>(
      (top, offer) =>
        (offer.savingPct ?? 0) > (top?.savingPct ?? 0) ? offer : top,
      null,
    );
    if (best) best.best = true;
  } else if (sets.length) {
    offersKind = "set";
    offers = sets.map((row) => ({
      ...toRow(row, lang),
      kind: "set" as const,
      visits: null,
      perVisit: null,
      saving: null,
      savingPct: null,
      best: false,
      group: "",
      single: null,
    }));
  }

  if (intro.length && offersKind !== "subscription") {
    const introOffers = intro.map((row) => ({
      ...toRow(row, lang),
      kind: "intro" as const,
      visits: null,
      perVisit: null,
      saving: null,
      savingPct: null,
      best: false,
      group: "",
      single: null,
    }));
    if (offersKind === "set")
      groups.unshift({
        title: lang === "lv" ? "Pirmais apmeklējums" : "Первое посещение",
        items: introOffers,
      });
    else {
      offers = introOffers;
      offersKind = "intro";
    }
  }

  const visibleGroups = groups.filter((group) => group.items.length);
  const singlePrices = visibleGroups
    .flatMap((group) => group.items.map((item) => item.price))
    .filter((p): p is number => p !== null);
  const allPrices = [
    ...singlePrices,
    ...offers
      .map((offer) => offer.price)
      .filter((p): p is number => p !== null),
  ];
  const perVisit = offers
    .map((offer) => offer.perVisit)
    .filter((p): p is number => p !== null);
  const offerPrices = offers
    .map((offer) => offer.price)
    .filter((p): p is number => p !== null);

  if (!allPrices.length) return null;

  return {
    groups: visibleGroups,
    offers,
    offersKind,
    fromPrice: singlePrices.length
      ? Math.min(...singlePrices)
      : Math.min(...allPrices),
    fromPerVisit: perVisit.length ? Math.min(...perVisit) : null,
    fromOffer: offerPrices.length ? Math.min(...offerPrices) : null,
    highPrice: Math.max(...allPrices),
  };
}

export async function loadProcedurePrices(slug: string, lang: Lang) {
  const content = await loadGoogleSheetsContent();
  return buildProcedurePrices(content, slug, lang);
}
