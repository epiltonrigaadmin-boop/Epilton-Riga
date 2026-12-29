import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CalendarCheck, Check, MessageCircle } from "lucide-react";
import { BeforeAfter, RevealObserver } from "@/components/procedures/ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "@/components/procedures/LandingParts";
import { ProcedureSchema } from "@/components/procedures/ProcedureSchema";
import "@/components/procedures/landing.css";
import { ProcedureSubscriptions } from "@/components/procedures/Subscriptions";
import { ProcedureReviews } from "@/components/procedures/Reviews";
import { optimizedPhoto, Photo } from "@/components/procedures/Photo";

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "procedury/karboksiterapija",
  title: "Карбокситерапия лица в Риге — без инъекций | EPIL_TON",
  description:
    "Неинвазивная карбокситерапия для лица, шеи и декольте в Риге. Процедура проводится без инъекций. Иманта, Kurzemes prospekts 15b.",
  image: "/images/og/karboksiterapija.jpg",
});

const IMG = "/procedury/karboksiterapija";
const HERO_IMG = `${IMG}/device.jpg`;


const tags = ["Без инъекций", "Неинвазивная процедура", "Сияние кожи", "Свежий и ухоженный вид"];

const suitableFor = [
  "замечает тусклый цвет лица",
  "имеет уставший внешний вид кожи",
  "хочет добавить коже сияния",
  "хочет улучшить визуальное состояние кожи",
  "ищет освежающий уход за лицом",
  "хочет подготовить кожу к важному событию",
  "предпочитает неинвазивные косметические процедуры",
];

const benefits = [
  ["Сияние кожи", "Кожа выглядит более свежей, сияющей и ухоженной."],
  ["Свежий внешний вид", "Помогает уменьшить визуальные признаки усталости и тусклости кожи."],
  ["Ухоженная и увлажнённая кожа", "Способствует улучшению внешнего вида и ощущению комфорта кожи."],
  ["Более ровный тон", "Уход за кожей, которая выглядит тусклой и неравномерной."],
  [
    "Бережный неинвазивный уход",
    "Процедура проводится без инъекций и подходит для тех, кто предпочитает косметический уход без агрессивного вмешательства.",
  ],
];

const steps = [
  {
    title: "Очищение кожи",
    text: "Бережно очищаем кожу лица от загрязнений и остатков косметики, подготавливая её к процедуре.",
  },
  {
    title: "Нанесение специального геля",
    text: "На кожу наносится специальный гель, подобранный в соответствии с выбранным протоколом карбокситерапии.",
  },
  {
    title: "Проведение карбокситерапии",
    text: "С помощью специальной манипулы с насадкой, содержащей бикарбонат натрия, последовательно обрабатываем участки кожи. В результате взаимодействия компонентов происходит химическая реакция с высвобождением углекислого газа (CO₂), который воздействует на кожу и способствует улучшению её микроциркуляции и насыщению тканей кислородом.",
    note: "Во время процедуры вы можете расслабиться и насладиться приятным уходом.",
  },
  {
    title: "Завершающий уход",
    text: "В завершение наносится восстанавливающая маска, которая помогает успокоить и увлажнить кожу. Специалист также даст рекомендации по дальнейшему домашнему уходу.",
  },
];

export default function KarboksiterapijaPage() {
  return (
    <main className="v2">
      <RevealObserver />

      <ProcedureSchema lang="ru" slug="karboksiterapija" />
      <LandingHeader
        lang="ru"
        slug="karboksiterapija"
        nav={[
          ["chto-eto", "О процедуре"],
          ["komu", "Кому подходит"],
          ["etapy", "Как проходит"],
          ["rezultat", "Результат"],
        ]}
      />

      <section className="v2-hero2">
        <div className="v2-wrap v2-hero2-grid">
        <div className="v2-hero-copy2">
          <p className="v2-kicker">
            <span /> {tags.join(" · ")}
          </p>
          <h1>
            Карбокситерапия <em>свежесть и сияние кожи</em>
          </h1>
          <p className="v2-hero-lead">
            Подарите своей коже свежесть, сияние и профессиональный уход с помощью неинвазивной карбокситерапии.
          </p>
          <p className="v2-hero-lead v2-hero-lead-2">
            Процедура проводится без инъекций и повреждения кожи иглами. Воздействие CO₂ направлено на улучшение
            внешнего вида кожи, помогает придать ей более свежий, сияющий и ухоженный вид.
          </p>
          <div className="v2-hero-actions">
            <BookBtn slug="karboksiterapija" lang="ru">Записаться на процедуру</BookBtn>
            <a className="v2-ghost" href={links.whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={18} /> WhatsApp
            </a>
          </div>
          <dl className="v2-proof">
            <div>
              <dt>0</dt>
              <dd>инъекций</dd>
            </div>
            <div>
              <dt>CO₂</dt>
              <dd>неинвазивная процедура</dd>
            </div>
            <div>
              <dt>5–12</dt>
              <dd>процедур рекомендует производитель</dd>
            </div>
          </dl>
        </div>
        <figure className="v2-hero2-media">
          <Photo src={HERO_IMG} alt="Аппарат для карбокситерапии в EPIL_TON Riga" priority />
          <div className="v2-hero-tag">
            <CalendarCheck size={18} />
            <div>
              <strong>Запись открыта</strong>
              <span>Kurzemes prospekts 15b, Rīga</span>
            </div>
          </div>
        </figure>
        </div>
      </section>

      <ProcedureSubscriptions slug="karboksiterapija" lang="ru" soft />

      <section className="v2-sec" id="komu">
        <div className="v2-wrap v2-pain">
          <div data-reveal>
            <p className="v2-label">Лицо · шея · декольте</p>
            <h2>Кому подходит карбокситерапия?</h2>
            <p className="v2-muted">
              Процедура подходит для ухода за лицом, шеей и зоной декольте — идеальный выбор для тусклой и уставшей
              кожи, когда хочется вернуть свежесть, естественное сияние и отдохнувший вид.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">Процедура может подойти тем, кто:</p>
            <ul className="v2-pain-grid">
              {suitableFor.map((p) => (
                <li key={p}>
                  <Check size={16} strokeWidth={2.4} />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="chto-eto">
        <div className="v2-wrap v2-how">
          <figure className="v2-video" data-reveal>
            <video
              src={`${IMG}/process.mp4`}
              poster={optimizedPhoto(`${IMG}/process-poster.jpg`, 640)}
              data-autoplay
              muted
              loop
              playsInline
              preload="none"
              aria-label="Видео процедуры карбокситерапии"
            />
          </figure>
          <div data-reveal>
            <p className="v2-label">О процедуре</p>
            <h2>Что такое карбокситерапия?</h2>
            <p className="v2-muted">
              Карбокситерапия — это косметическая процедура, во время которой на поверхности кожи образуется углекислый
              газ (CO₂), который проникает в кожу.
            </p>
            <p className="v2-callout">
              В отличие от классической карбокситерапии, процедура проводится <strong>без инъекций</strong>.
            </p>
            <p className="v2-muted">
              Воздействие CO₂ направлено на улучшение внешнего вида кожи, свежести, сияния и тонуса.
            </p>
            <p className="v2-muted">
              Процедура подходит тем, кто хочет улучшить состояние кожи, придать ей более свежий и ухоженный вид, не
              прибегая к инъекционным методам.
            </p>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-dark">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label light">Преимущества</p>
            <h2>Какие преимущества даёт процедура?</h2>
          </div>
          <ol className="v2-benefits">
            {benefits.map(([t, d], i) => (
              <li key={t} data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span>0{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-sec" id="etapy">
        <div className="v2-wrap">
          <div className="v2-head" data-reveal>
            <p className="v2-label">Этапы</p>
            <h2>Как проходит процедура?</h2>
          </div>
          <div className="v2-steps-layout">
            <div className="v2-steps-media" data-reveal>
              <figure className="v2-steps-photo main">
                <Photo src={`${IMG}/process-cheek.jpg`} alt="Проведение карбокситерапии" />
              </figure>
              <figure className="v2-steps-photo inset">
                <Photo src={`${IMG}/process-forehead.jpg`} alt="Проведение карбокситерапии" />
              </figure>
            </div>
            <ol className="v2-steps v2-steps-v">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal className={s.note ? "is-key" : ""} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="v2-step-dot">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                {s.note ? <p className="v2-step-note">{s.note}</p> : null}
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="rezultat">
        <div className="v2-wrap v2-result">
          <div data-reveal>
            <p className="v2-label">Результат</p>
            <h2>Результат процедуры</h2>
            <p className="v2-muted">После процедуры кожа будет выглядеть более свежей, сияющей и ухоженной.</p>
            <p className="v2-muted">
              Карбокситерапия может стать как приятной разовой процедурой для освежения кожи, так и частью регулярного
              ухода.
            </p>
            <p className="v2-fine">
              Результат индивидуален и зависит от исходного состояния кожи, особенностей организма и рекомендованного
              ухода.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-label">До и после</p>
            <div className="v2-ba-pair">
              <BeforeAfter before={`${IMG}/before-1.jpg`} after={`${IMG}/after-1.jpg`} />
              <BeforeAfter before={`${IMG}/before-2.jpg`} after={`${IMG}/after-2.jpg`} />
            </div>
            <p className="v2-fine">Потяните ползунок, чтобы сравнить. Результаты индивидуальны и могут отличаться.</p>
          </div>
        </div>
        <ProcedureReviews slug="karboksiterapija" lang="ru" />
      </section>

      <section className="v2-sec">
        <div className="v2-wrap">
          <div className="v2-head center" data-reveal>
            <p className="v2-label">Курс</p>
            <h2>Сколько процедур рекомендуется?</h2>
          </div>
          <div className="v2-plans">
            <article data-reveal>
              <h3>Одна процедура</h3>
              <p className="v2-plan-text">
                Для ухода за кожей можно выбрать одну процедуру, чтобы освежить и улучшить внешний вид кожи.
              </p>
              <BookBtn slug="karboksiterapija" lang="ru" variant="outline">Записаться на процедуру</BookBtn>
            </article>
            <article className="is-featured" data-reveal>
              <h3>Курс процедур</h3>
              <p className="v2-plan-text">Для более комплексного результата рекомендуется курс процедур.</p>
              <p className="v2-plan-text">
                Производитель рекомендует ориентировочно <strong>5–12 процедур</strong>, однако количество и частота
                подбираются индивидуально, в зависимости от состояния кожи и желаемого результата.
              </p>
              <BookBtn slug="karboksiterapija" lang="ru" variant="light">Записаться на процедуру</BookBtn>
            </article>
          </div>
        </div>
      </section>

      <OtherProcedures slug="karboksiterapija" lang="ru" />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner" data-reveal>
          <div>
            <h2>Подарите своей коже свежесть, сияние и профессиональный уход</h2>
            <p>EPIL_TON Riga · Kurzemes prospekts 15b, Иманта, Рига</p>
          </div>
          <BookBtn slug="karboksiterapija" lang="ru" variant="light">Записаться на процедуру</BookBtn>
        </div>
      </section>

      <LandingFooter slug="karboksiterapija" lang="ru" />
    </main>
  );
}
