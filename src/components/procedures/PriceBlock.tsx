import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import type { PriceOffer, ProcedurePrices } from "@/lib/procedurePrices";
import { localePath, siteUrl } from "@/lib/seo";
import { links } from "./LandingParts";
import "./prices.css";

const ui = {
  ru: {
    label: "Цены",
    title: {
      subscription: "Цены и абонементы",
      set: "Цены и комплекты",
      intro: "Цены",
      none: "Цены",
    },
    offers: {
      subscription: "Абонементы",
      set: "Комплекты",
      intro: "Первое посещение",
    },
    single: "Разовое посещение",
    badge: { subscription: "Выгодно", set: "Выгодно", intro: "Первый визит" },
    best: "Лучший выбор",
    visits: (n: number) =>
      `${n} ${n % 10 === 1 && n % 100 !== 11 ? "посещение" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "посещения" : "посещений"}`,
    perVisit: "за визит",
    saving: "экономия",
    once: "разово",
    book: "Записаться",
    from: "от",
    allPrices: "Все цены",
    heroOffer: {
      subscription: "абонемент от",
      set: "комплекты от",
      intro: "первое посещение",
    },
  },
  lv: {
    label: "Cenas",
    title: {
      subscription: "Cenas un abonementi",
      set: "Cenas un komplekti",
      intro: "Cenas",
      none: "Cenas",
    },
    offers: {
      subscription: "Abonementi",
      set: "Komplekti",
      intro: "Pirmais apmeklējums",
    },
    single: "Vienreizējs apmeklējums",
    badge: { subscription: "Izdevīgi", set: "Izdevīgi", intro: "Pirmā vizīte" },
    best: "Labākā izvēle",
    visits: (n: number) =>
      `${n} ${n % 10 === 1 && n % 100 !== 11 ? "apmeklējums" : "apmeklējumi"}`,
    perVisit: "par vizīti",
    saving: "ietaupījums",
    once: "vienreiz",
    book: "Pierakstīties",
    from: "no",
    allPrices: "Visas cenas",
    heroOffer: {
      subscription: "abonements no",
      set: "komplekti no",
      intro: "pirmais apmeklējums",
    },
  },
} as const;

export const PRICES_ID = "ceny";

export const pricesNavLabel = (lang: Lang) => ui[lang].label;

const eur = (value: number) =>
  `${Number.isInteger(value) ? value : value.toFixed(2).replace(".", ",")} €`;

export function HeroPrice({
  prices,
  lang,
}: {
  prices: ProcedurePrices | null;
  lang: Lang;
}) {
  if (!prices?.fromPrice) return null;
  const t = ui[lang];
  const offer =
    prices.offersKind === "subscription" && prices.fromPerVisit
      ? `${t.heroOffer.subscription} ${eur(prices.fromPerVisit)} ${t.perVisit}`
      : prices.offersKind && prices.fromOffer
        ? `${t.heroOffer[prices.offersKind]} ${eur(prices.fromOffer)}`
        : null;

  return (
    <a className="pr-hero" href={`#${PRICES_ID}`}>
      <span>
        {t.from} <b>{eur(prices.fromPrice)}</b>
      </span>
      {offer ? <span className="pr-hero-offer">{offer}</span> : null}
      <span className="pr-hero-link">
        {t.allPrices} <span aria-hidden="true">↓</span>
      </span>
    </a>
  );
}

export function stickyPrice(prices: ProcedurePrices | null, lang: Lang) {
  return prices?.fromPrice ? `${ui[lang].from} ${eur(prices.fromPrice)}` : null;
}

function OfferCard({ offer, lang }: { offer: PriceOffer; lang: Lang }) {
  const t = ui[lang];
  return (
    <article className={`pr-offer${offer.best ? " is-best" : ""}`}>
      <span className="pr-badge">
        {offer.best ? t.best : t.badge[offer.kind]}
      </span>
      <h3>{offer.name}</h3>
      <p className="pr-offer-meta">
        {offer.visits ? t.visits(offer.visits) : offer.duration}
      </p>
      <p className="pr-offer-price">
        {offer.price !== null ? eur(offer.price) : offer.priceText}
      </p>
      {offer.perVisit ? (
        <p className="pr-offer-per">
          {eur(offer.perVisit)} {t.perVisit}
        </p>
      ) : null}
      {offer.saving ? (
        <p className="pr-offer-save">
          {t.saving} {eur(offer.saving)}
          {offer.savingPct ? ` · −${offer.savingPct}%` : ""}
        </p>
      ) : null}
      <a
        className="pr-offer-btn"
        href={offer.booking || links.booking}
        target="_blank"
        rel="noreferrer"
      >
        {t.book}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

function SubscriptionCard({
  packs,
  lang,
}: {
  packs: PriceOffer[];
  lang: Lang;
}) {
  const t = ui[lang];
  const first = packs[0];
  const best = packs.some((pack) => pack.best);
  return (
    <article className={`pr-offer pr-sub-card${best ? " is-best" : ""}`}>
      <span className="pr-badge">{best ? t.best : t.badge.subscription}</span>
      <h3>{first.name}</h3>
      {first.single ? (
        <p className="pr-offer-meta">
          {t.once} {eur(first.single)}
        </p>
      ) : null}
      <ul className="pr-packs">
        {packs.map((pack) => (
          <li key={pack.visits ?? pack.price}>
            <div>
              <span className="pr-pack-visits">
                {pack.visits ? t.visits(pack.visits) : pack.duration}
              </span>
              {pack.perVisit ? (
                <span className="pr-pack-per">
                  {eur(pack.perVisit)} {t.perVisit}
                </span>
              ) : null}
            </div>
            <div className="pr-pack-right">
              <span className="pr-pack-price">
                {pack.price !== null ? eur(pack.price) : pack.priceText}
              </span>
              {pack.savingPct ? (
                <span className="pr-pack-save">−{pack.savingPct}%</span>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
      {packs.some((pack) => pack.saving) ? (
        <p className="pr-offer-save">
          {t.saving} {t.from}{" "}
          {eur(Math.min(...packs.map((pack) => pack.saving ?? Infinity)))}{" "}
          {lang === "ru" ? "до" : "līdz"}{" "}
          {eur(Math.max(...packs.map((pack) => pack.saving ?? 0)))}
        </p>
      ) : null}
      <a
        className="pr-offer-btn"
        href={first.booking || links.booking}
        target="_blank"
        rel="noreferrer"
      >
        {t.book}
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

export function PriceBlock({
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
  const t = ui[lang];
  const kind = prices.offersKind ?? "none";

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
      offerCount:
        prices.groups.reduce((sum, group) => sum + group.items.length, 0) +
        prices.offers.length,
    },
  };

  return (
    <section className="v2-sec pr" id={PRICES_ID}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="v2-wrap">
        <div className="pr-head" data-reveal>
          <p className="v2-label">{t.label}</p>
          <h2>{t.title[kind]}</h2>
        </div>

        <div
          className={`pr-body${prices.offers.length === 1 ? " is-side" : ""}`}
        >
          {prices.offers.length && prices.offersKind ? (
            <div className="pr-offers-wrap" data-reveal>
              <p className="pr-sub">{t.offers[prices.offersKind]}</p>
              <div className="pr-offers">
                {prices.offersKind === "subscription"
                  ? Array.from(
                      prices.offers.reduce(
                        (map, offer) =>
                          map.set(offer.group, [
                            ...(map.get(offer.group) ?? []),
                            offer,
                          ]),
                        new Map<string, PriceOffer[]>(),
                      ),
                    ).map(([group, packs]) => (
                      <SubscriptionCard
                        key={group}
                        packs={[...packs].sort(
                          (a, b) => (a.visits ?? 0) - (b.visits ?? 0),
                        )}
                        lang={lang}
                      />
                    ))
                  : prices.offers.map((offer, index) => (
                      <OfferCard
                        key={`${offer.name}-${index}`}
                        offer={offer}
                        lang={lang}
                      />
                    ))}
              </div>
            </div>
          ) : null}

          <div className="pr-list" data-reveal>
            {prices.groups.map((group, index) => (
              <div className="pr-group" key={group.title ?? index}>
                <p className="pr-sub">{group.title ?? t.single}</p>
                <ul>
                  {group.items.map((item, itemIndex) => (
                    <li key={`${item.name}-${itemIndex}`}>
                      <span className="pr-name">{item.name}</span>
                      <span className="pr-dur">{item.duration}</span>
                      <span className="pr-price">
                        {item.price !== null ? eur(item.price) : item.priceText}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
