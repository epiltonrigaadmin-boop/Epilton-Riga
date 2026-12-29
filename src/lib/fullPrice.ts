import type { SiteContent } from "@/lib/googleSheets";

type PriceCategory = SiteContent["priceCategories"][number];
type PriceItem = PriceCategory["items"][number];

const setParts: Record<string, RegExp> = {
  "глубокое бикини": /^глубокое бикини/,
  подмышки: /^подмышки/,
  голени: /^голени/,
  бедра: /^бедра/,
  "ноги полностью": /^ноги полностью/,
  "массаж спины": /^классический массаж спины/,
  "массаж тела": /^классический массаж всего тела/,
  "массаж лица и декольте с маской": /^массаж лица и декольте с .*маской/,
};

const normalize = (value: string) => value.trim().toLowerCase().replace(/ё/g, "е");

export const euros = (price: string) => {
  const match = price.trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:EUR|€)$/i);
  return match ? Number(match[1].replace(",", ".")) : null;
};

export const isSubscription = (name: string) => /^абонемент:/i.test(name.trim());

const isIntro = (name: string) => /ознаком/i.test(name);

function subscriptionFullPrice([name, , , duration]: PriceItem, category: PriceCategory) {
  const count = Number(name.match(/\d+/)?.[0] || 0);
  const single = category.items.find(
    ([ru, , price, time]) => time === duration && euros(price) !== null && !isSubscription(ru) && !isIntro(ru),
  );
  return single ? (euros(single[2]) || 0) * count : null;
}

function setFullPrice([name]: PriceItem, categories: readonly PriceCategory[]) {
  const parts = normalize(name.replace(/^[^:]+:/, "")).split("+");
  if (parts.length < 2) return null;

  const items = categories.flatMap((category) => category.items as readonly PriceItem[]);
  let total = 0;
  for (const part of parts) {
    const prices = part.split("/").flatMap((option) => {
      const pattern = setParts[option.trim()];
      if (!pattern) return [];
      return items.filter(([ru]) => pattern.test(normalize(ru)) && !ru.includes("+")).map(([, , price]) => euros(price));
    });
    const known = prices.filter((price): price is number => price !== null);
    if (!known.length) return null;
    total += Math.min(...known);
  }
  return total;
}

export function fullPrice(item: PriceItem, category: PriceCategory, categories: readonly PriceCategory[]) {
  const price = euros(item[2]);
  if (price === null) return null;

  const full = isSubscription(item[0]) ? subscriptionFullPrice(item, category) : setFullPrice(item, categories);
  return full !== null && full > price ? `${full} EUR` : null;
}

export function priceSets(categories: readonly PriceCategory[]) {
  const sets = categories.flatMap((category, index) => {
    const start = category.items.findIndex(([ru]) => ru === "__section__:Комплекты");
    if (start < 0) return [];

    const items = category.items.slice(start + 1).filter(([ru, , price]) => ru.includes("+") && euros(price) !== null);
    if (!items.length) return [];

    const prices = items.map(([, , price]) => euros(price) || 0);
    const savings = items.map((item, i) => (euros(fullPrice(item, category, categories) || "") || prices[i]) - prices[i]);
    return [{ index, ru: category.ru, lv: category.lv, from: Math.min(...prices), saving: Math.max(...savings) }];
  });

  return { sets, saving: Math.max(0, ...sets.map((set) => set.saving)) };
}
