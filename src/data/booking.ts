import type { Lang } from "@/data/fallbackContent";

type Services = {
  main: string;
  subscriptions: Record<number, string>;
  minutes?: number;
};

const services: Record<string, Services> = {
  "alvi-prague-3-v-1": {
    main: "22917425",
    subscriptions: { 3: "24556395", 6: "24556398", 10: "24556401" },
    minutes: 60,
  },
  "velashape-v-nine": {
    main: "21812888",
    subscriptions: { 3: "24556416", 6: "24556423", 10: "24556431" },
    minutes: 60,
  },
  "rf-lifting": {
    main: "24249105",
    subscriptions: { 3: "24555143", 6: "24555207" },
  },
  "rf-vakuums": {
    main: "22651173",
    subscriptions: {},
  },
  karboksiterapija: {
    main: "23585049",
    subscriptions: { 3: "24556209", 6: "24556368" },
  },
};

const base = (lang: Lang) => `https://dikidi.net/${lang === "ru" ? "ru/" : ""}1941764`;
const serviceHref = (id: string, lang: Lang) => `${base(lang)}?p=2.pi-ssm-si&s=${id}`;

export function bookingHref(slug: string, lang: Lang) {
  const service = services[slug];
  return service ? serviceHref(service.main, lang) : `${base(lang)}?p=1.pi-ssm`;
}

export function subscriptionHref(slug: string, lang: Lang, visits: number) {
  const id = services[slug]?.subscriptions[visits];
  return id ? serviceHref(id, lang) : undefined;
}

export const subscriptionMinutes = (slug: string) => services[slug]?.minutes;
