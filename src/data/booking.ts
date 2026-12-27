import type { Lang } from "@/data/fallbackContent";

type Services = { main: string; byMinutes?: Record<number, string> };

const services: Record<string, Services> = {
  "alvi-prague-3-v-1": { main: "22917420", byMinutes: { 30: "22917420", 60: "22917425" } },
  "velashape-v-nine": { main: "22035574", byMinutes: { 30: "22035574", 60: "21812888" } },
  "rf-lifting": { main: "24249105" },
  karboksiterapija: { main: "23585049" },
};

export function bookingHref(slug: string, lang: Lang, minutes?: number) {
  const base = `https://dikidi.net/${lang === "ru" ? "ru/" : ""}1941764`;
  const service = services[slug];
  if (!service) return `${base}?p=1.pi-ssm`;

  const id = (minutes && service.byMinutes?.[minutes]) || service.main;
  return `${base}?p=2.pi-ssm-si&s=${id}`;
}
