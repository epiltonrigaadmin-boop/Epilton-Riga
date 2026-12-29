import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import { loadPriceRows, loadSubscriptions } from "@/lib/subscriptions";
import { BookBtn } from "./LandingParts";
import "./subscriptions.css";

const copy = {
  ru: {
    title: "Абонементы",
    laserTitle: "Абонементы и скидки",
    book: "Записаться",
    was: "вместо",
    zonesTitle: "Цены лазерной эпиляции по зонам",
    zones: "Зоны",
    sets: "Комплекты",
    split: (visits: string) => `Абонемент на ${visits} посещений можно разделить на два платежа.`,
    and: " и ",
  },
  lv: {
    title: "Abonementi",
    laserTitle: "Abonementi un atlaides",
    book: "Pierakstīties",
    was: "nevis",
    zonesTitle: "Lāzerepilācijas cenas pa zonām",
    zones: "Zonas",
    sets: "Komplekti",
    split: (visits: string) => `Abonementu ${visits} reizēm iespējams sadalīt divos maksājumos.`,
    and: " un ",
  },
};

const bodyNote = {
  ru: "Абонемент можно использовать для VelaShape, массажа 3 в 1 или свободно комбинировать оба вида.",
  lv: "Abonementu var izmantot VelaShape, masāžai 3 vienā vai brīvi kombinēt abus masāžas veidus.",
};

const notes: Record<string, Record<Lang, string>> = {
  "alvi-prague-3-v-1": bodyNote,
  "velashape-v-nine": bodyNote,
  "rf-lifting": {
    ru: "Абонемент можно использовать для RF-лифтинга, RF-лифтинга с вакуумом или свободно комбинировать оба вида.",
    lv: "Abonementu var izmantot RF liftingam, RF liftingam ar vakuumu vai brīvi kombinēt abus veidus.",
  },
  karboksiterapija: {
    ru: "Абонемент можно комбинировать с RF + вакуумным массажем лица.",
    lv: "Abonementu iespējams kombinēt ar RF + vakuuma masāžu sejai.",
  },
};

export async function ProcedureSubscriptions({ slug, lang, soft = false }: { slug: string; lang: Lang; soft?: boolean }) {
  const data = await loadSubscriptions(slug, lang);
  if (!data) return null;

  const t = copy[lang];
  const prices = slug === "lazerepilacija" ? await loadPriceRows(slug, lang) : null;
  const splitVisits = data.visits.filter((count) => count >= 6);

  return (
    <section className={`v2-sec sb-sec${soft ? " v2-soft" : ""}`} id="abonementy">
      <div className="v2-wrap sb-grid" data-reveal>
        <div>
          <h2>{data.visits.length ? t.title : t.laserTitle}</h2>
          {splitVisits.length ? <p className="v2-muted">{t.split(splitVisits.join(t.and))}</p> : null}
          {notes[slug] ? <p className="v2-muted">{notes[slug][lang]}</p> : null}
        </div>
        <div>
          <div className="sb-groups">
            {data.groups.map((group) => (
              <div key={group.title || "all"}>
                {group.title ? <h3>{group.title}</h3> : null}
                <ul className="sb-list">
                  {group.rows.map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <span className="sb-price">
                        {row.was ? (
                          <s>
                            <span className="sb-sr">{t.was} </span>
                            {row.was}
                          </s>
                        ) : null}
                        <strong>{row.price}</strong>
                      </span>
                      {row.href ? (
                        <a
                          className="sb-book"
                          href={row.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${t.book}: ${row.label}, ${row.price}`}
                        >
                          <span>{t.book}</span>
                          <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {data.groups.some((group) => group.rows.some((row) => row.href)) ? null : (
            <BookBtn slug={slug} lang={lang}>
              {t.book}
            </BookBtn>
          )}
          {prices?.single.length ? (
            <details className="sb-zones">
              <summary>
                {t.zonesTitle}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <div className="sb-groups">
                {[
                  { title: t.zones, rows: prices.single },
                  { title: t.sets, rows: prices.sets },
                ]
                  .filter((group) => group.rows.length)
                  .map((group) => (
                    <div key={group.title}>
                      <h3>{group.title}</h3>
                      <ul className="sb-list">
                        {group.rows.map((row) => (
                          <li key={row.label}>
                            <span>{row.label}</span>
                            <span className="sb-price">
                              {row.was ? (
                                <s>
                                  <span className="sb-sr">{t.was} </span>
                                  {row.was}
                                </s>
                              ) : null}
                              <strong>{row.price}</strong>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
              </div>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}
