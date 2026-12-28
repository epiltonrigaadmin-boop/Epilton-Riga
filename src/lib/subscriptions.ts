import type { Lang } from "@/data/fallbackContent";
import { subscriptionHref, subscriptionMinutes } from "@/data/booking";
import { loadGoogleSheetsContent } from "@/lib/googleSheets";

export type SubscriptionRow = { label: string; price: string; was?: string; href?: string };
export type SubscriptionGroup = { title?: string; rows: SubscriptionRow[] };
export type Subscriptions = { groups: SubscriptionGroup[]; visits: number[] };

const categories: Record<string, string> = {
  "alvi-prague-3-v-1": "alvi prague 3 в 1",
  "velashape-v-nine": "массаж vela shape 5 in 1",
  "rf-lifting": "vela shape лица",
  karboksiterapija: "карбокситерапия",
  lazerepilacija: "лазерная эпиляция",
};

const euros = (price: string) => {
  const match = price.trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:EUR|€)$/i);
  return match ? Number(match[1].replace(",", ".")) : null;
};

const stripBrackets = (value: string) => value.replace(/\s*\([^)]*\)\s*$/, "").trim();

export async function loadSubscriptions(slug: string, lang: Lang): Promise<Subscriptions | null> {
  const content = await loadGoogleSheetsContent();
  const category = content.priceCategories.find((item) => item.ru.trim().toLowerCase() === categories[slug]);
  if (!category) return null;

  const items = category.items.map(([ru, lv, price, duration]) => ({ ru, lv, price, duration }));
  const isSubscription = (ru: string) => /^абонемент:/i.test(ru.trim());

  const discounts = items.filter((item) => /^[−-]\d+\s*%$/.test(item.price.trim()));
  if (discounts.length) {
    return {
      groups: [{ rows: discounts.map((item) => ({ label: item[lang], price: item.price.trim() })) }],
      visits: [],
    };
  }

  const single = new Map<string, number>();
  items.forEach((item) => {
    const price = euros(item.price);
    if (price === null || isSubscription(item.ru) || /ознаком/i.test(item.ru)) return;
    if (!single.has(item.duration)) single.set(item.duration, price);
  });

  const toMinutes = (duration: string) => {
    const amount = Number(duration.match(/\d+/)?.[0] || 0);
    return /h/.test(duration) ? amount * 60 : amount;
  };
  const bookableMinutes = subscriptionMinutes(slug);

  const visits = new Set<number>();
  const groups = new Map<string, SubscriptionRow[]>();
  items.forEach((item) => {
    const price = euros(item.price);
    if (price === null || !isSubscription(item.ru)) return;

    const count = Number(item.ru.match(/\d+/)?.[0] || 0);
    const href = subscriptionHref(slug, lang, count);
    if (!href || (bookableMinutes && toMinutes(item.duration) !== bookableMinutes)) return;

    const full = (single.get(item.duration) || 0) * count;
    const label = stripBrackets(item[lang].replace(/^[^:]+:\s*/, ""));
    const rows = groups.get(item.duration) || [];

    rows.push({ label, price: `${price} €`, was: full > price ? `${full} €` : undefined, href });
    groups.set(item.duration, rows);
    visits.add(count);
  });
  if (!groups.size) return null;

  const durationTitle = (duration: string) =>
    lang === "ru" ? duration.replace("min", "мин").replace(/\bh\b/, "ч") : duration;

  return {
    groups: Array.from(groups, ([duration, rows]) => ({
      title: bookableMinutes ? durationTitle(duration) : undefined,
      rows,
    })),
    visits: Array.from(visits),
  };
}
