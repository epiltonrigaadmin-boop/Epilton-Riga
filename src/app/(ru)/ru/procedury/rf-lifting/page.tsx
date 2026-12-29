import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CalendarCheck, Check, MessageCircle, ShieldAlert } from "lucide-react";
import { RevealObserver } from "@/components/procedures/ProcedureFx";
import { BookBtn, LandingFooter, LandingHeader, links, OtherProcedures } from "@/components/procedures/LandingParts";
import { ProcedureSchema } from "@/components/procedures/ProcedureSchema";
import "@/components/procedures/landing.css";
import { ProcedureSubscriptions } from "@/components/procedures/Subscriptions";
import "@/components/procedures/rf.css";
import { ProcedureReviews } from "@/components/procedures/Reviews";
import { RfVacuum } from "@/components/procedures/RfVacuum";
import { optimizedPhoto, Photo } from "@/components/procedures/Photo";

export const metadata: Metadata = pageMetadata({
  lang: "ru",
  path: "procedury/rf-lifting",
  title: "RF-лифтинг лица в Риге — шея и декольте | EPIL_TON",
  description:
    "RF-лифтинг лица, шеи и декольте в EPIL_TON Rīga: аппаратная процедура на Alvi Prague PX-7000 для работы с упругостью и качеством кожи. Kurzemes prospekts 15b.",
  image: "/images/og/rf-lifting.jpg",
});

const IMG = "/procedury/rf-lifting";
const HERO_IMG = `${IMG}/hero.jpg`;
const ZONE_IMG = [`${IMG}/zone-face.jpg`, `${IMG}/zone-neck.jpg`, `${IMG}/zone-decollete.jpg`];
const DEVICE_IMG = "/images/services/alvi-prague.webp";

const zones = [
  ["Лицо", "На лице возрастные изменения чаще проявляются в виде снижения упругости, изменения овала и появления морщин."],
  ["Шея", "На шее постепенно становятся заметнее складки и снижение тонуса кожи."],
  ["Декольте", "В области декольте могут появляться мелкие морщины, заломы и признаки фотостарения."],
];

const steps = [
  ["Подготовка кожи", "Кожа лица, шеи и декольте очищается от макияжа, загрязнений и остатков косметических средств."],
  [
    "Нанесение контактного средства",
    "На обрабатываемую поверхность наносится специальный проводящий крем, предназначенный для использования с RF-оборудованием. Он обеспечивает необходимую электропроводящую среду между манипулой и кожей.",
  ],
  [
    "Радиочастотное воздействие",
    "Специалист последовательно обрабатывает лицо, шею и декольте с помощью RF-манипулы. Во время процедуры ощущается постепенное тепло. Интенсивность воздействия регулируется индивидуально, чтобы обеспечить комфортное проведение сеанса.",
  ],
  ["Завершающий уход", "После завершения RF-воздействия контактный крем удаляется. На кожу наносится восстанавливающая маска."],
];

const expect = [
  "Улучшения упругости и эластичности кожи.",
  "Более гладкого и ровного рельефа.",
  "Уменьшения выраженности некоторых мелких морщин.",
  "Улучшения визуальной плотности кожи.",
  "Более ухоженного и свежего внешнего вида лица, шеи и декольте.",
  "Умеренного улучшения выраженности возрастной дряблости.",
];

const suitable = [
  "Снижение упругости и плотности кожи.",
  "Первые проявления возрастных изменений.",
  "Умеренная дряблость кожи.",
  "Небольшие морщины и заломы.",
  "Потеря чёткости контуров лица.",
  "Необходимость поддержания качества и тонуса кожи.",
];

export default function RfLiftingPage() {
  return (
    <main className="v2 rf">
      <RevealObserver />
      <ProcedureSchema lang="ru" slug="rf-lifting" />
      <LandingHeader
        lang="ru"
        slug="rf-lifting"
        nav={[
          ["kozha", "Почему кожа теряет упругость"],
          ["etapy", "Как проходит"],
          ["rezultat", "Результат"],
          ["ogranicheniya", "Ограничения"],
        ]}
      />

      <section className="v2-hero2">
        <div className="v2-wrap v2-hero2-grid">
          <div className="v2-hero-copy2">
            <p className="v2-kicker">
              <span /> Лицо · шея · декольте
            </p>
            <h1>
              RF-лифтинг лица, шеи и декольте
              <em>работа с упругостью и качеством кожи</em>
            </h1>
            <p className="v2-hero-lead">
              Возрастные изменения редко ограничиваются одной областью. Постепенно кожа теряет плотность, становится менее
              упругой, меняется рельеф, появляются морщины, а контуры лица становятся менее выраженными. Эти процессы
              затрагивают не только лицо, но и шею и зону декольте.
            </p>
            <p className="v2-hero-lead v2-hero-lead-2">
              Именно поэтому RF-лифтинг в EPIL_TON Rīga проводится как единая комплексная процедура, объединяющая три
              взаимосвязанные зоны.
            </p>
            <div className="v2-hero-actions">
              <BookBtn slug="rf-lifting" lang="ru">Записаться на процедуру</BookBtn>
              <a className="v2-ghost" href={links.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={18} /> WhatsApp
              </a>
            </div>
            <dl className="v2-proof">
              <div>
                <dt>3</dt>
                <dd>зоны в рамках одного сеанса</dd>
              </div>
              <div>
                <dt>RF</dt>
                <dd>радиочастотная технология</dd>
              </div>
              <div>
                <dt>PX-7000</dt>
                <dd>аппарат Alvi Prague</dd>
              </div>
            </dl>
          </div>
          <figure className="v2-hero2-media">
            <Photo src={HERO_IMG} alt="RF-лифтинг в EPIL_TON Rīga" width={900} height={1125} priority />
            <div className="v2-hero-tag">
              <CalendarCheck size={18} />
              <div>
                <strong>Запись открыта</strong>
                <span>Kurzemes prospekts 15b, Иманта, Рига</span>
              </div>
            </div>
          </figure>
        </div>
      </section>

      <ProcedureSubscriptions slug="rf-lifting" lang="ru" soft />

      <section className="v2-sec">
        <div className="v2-wrap rf-intro" data-reveal>
          <p className="v2-label">О процедуре</p>
          <p className="rf-statement">
            <strong>RF-лифтинг</strong> — это аппаратная методика, в основе которой лежит воздействие радиочастотной
            энергии на ткани. Её задача — создать контролируемый тепловой эффект в тканях, воздействуя на коллагеновые
            структуры дермы и стимулируя процессы их последующего ремоделирования.
          </p>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="kozha">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label">Кожа</p>
            <h2>Почему кожа теряет упругость?</h2>
            <p className="v2-muted">
              Чтобы понять принцип RF-лифтинга, важно разобраться, что происходит с кожей с течением времени.
            </p>
            <p className="v2-muted">
              Одну из главных ролей в поддержании её плотности и упругости играет дерма — слой кожи, в котором находится
              внеклеточный матрикс, состоящий в том числе из коллагеновых и эластиновых волокон.
            </p>
          </div>
          <div className="rf-trio">
            <article data-reveal>
              <h3>Коллаген</h3>
              <p>Коллаген формирует структурную основу кожи, а эластин помогает ей возвращаться в исходное состояние после растяжения и механического воздействия.</p>
            </article>
            <article data-reveal>
              <h3>Фибробласты</h3>
              <p>
                С возрастом активность фибробластов — клеток, участвующих в синтезе компонентов внеклеточного матрикса, —
                постепенно меняется. Существующие коллагеновые структуры также подвергаются естественной деградации.
              </p>
            </article>
            <article className="is-accent" data-reveal>
              <h3>Результат</h3>
              <p>
                В результате кожа постепенно теряет прежнюю плотность, эластичность и способность сохранять чёткий рельеф.
                Особенно заметны эти изменения в нижней трети лица, на шее и в области декольте.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-dark">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label light">Технология</p>
            <h2>Как радиочастотная энергия воздействует на кожу?</h2>
            <figure className="rf-tech-photo">
              <Photo src={`${IMG}/forehead.jpg`} alt="RF-лифтинг зоны лба" width={700} height={875} />
            </figure>
          </div>
          <div className="rf-dark-text" data-reveal>
            <p>
              RF (Radio Frequency) — это радиочастотная технология, при которой электрическая энергия преобразуется в
              тепло внутри тканей.
            </p>
            <p>
              При прохождении радиочастотного тока через ткани возникает сопротивление, в результате которого образуется
              тепло. При правильно подобранных параметрах воздействия происходит контролируемый прогрев целевых слоёв
              кожи.
            </p>
            <p>
              Тепловое воздействие влияет на структуру коллагеновых волокон и активность клеток дермы. Оно может
              способствовать изменению структуры существующего коллагена и запуску последующих процессов его обновления.
            </p>
            <p className="rf-highlight">
              Важная особенность этой технологии заключается в том, что эффект не ограничивается ощущением тепла во время
              сеанса. После процедуры в коже могут продолжаться процессы, связанные с ремоделированием коллагена, поэтому
              изменения плотности и упругости кожи могут становиться заметнее постепенно, в течение последующих недель.
            </p>
          </div>
        </div>
      </section>

      <section className="v2-sec">
        <div className="v2-wrap">
          <div className="v2-head rf-head" data-reveal>
            <p className="v2-label">Три зоны</p>
            <h2>Почему важно обрабатывать лицо, шею и декольте вместе?</h2>
            <p className="v2-muted">
              Лицо, шея и декольте формируют единую эстетическую зону. Однако кожа в этих областях отличается по толщине,
              плотности и анатомическому строению.
            </p>
          </div>
          <ol className="rf-zones">
            {zones.map(([name, text], i) => (
              <li key={name} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <Photo className="rf-zone-photo" src={ZONE_IMG[i]} alt={`RF-лифтинг: ${name}`} width={700} height={700} sizes="(max-width: 720px) 70vw, 380px" />
                <span>0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="rf-zones-foot" data-reveal>
            <p>
              Если уделять внимание только лицу, контраст между состоянием кожи лица и соседних областей может становиться
              более заметным.
            </p>
            <p>
              <strong>
                Комплексный RF-лифтинг позволяет последовательно работать со всеми тремя зонами в рамках одного сеанса,
                учитывая их анатомические особенности и индивидуальные потребности кожи.
              </strong>
            </p>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft">
        <div className="v2-wrap rf-device">
          <figure className="rf-device-photo" data-reveal>
            <Photo src={DEVICE_IMG} alt="Аппарат Alvi Prague PX-7000 в EPIL_TON Rīga" />
          </figure>
          <div data-reveal>
            <p className="v2-label">Оборудование</p>
            <h2>Аппаратный RF-лифтинг в EPIL_TON Rīga</h2>
            <p className="v2-muted">
              Для проведения процедуры мы используем профессиональный многофункциональный аппарат{" "}
              <strong>Alvi Prague PX-7000</strong>.
            </p>
            <p className="v2-muted">
              Аппарат оснащён RF-манипулами с различным количеством электродов, предназначенными для радиочастотного
              воздействия. Конфигурация электродов определяет особенности распределения энергии между ними.
            </p>
            <p className="v2-muted">
              В рамках процедуры используется соответствующая RF-манипула, а параметры воздействия подбираются
              специалистом с учётом обрабатываемой зоны, состояния кожи и индивидуальной переносимости.
            </p>
            <p className="v2-callout">
              Работа проводится последовательно: от лица к шее и декольте. Особое внимание уделяется равномерности
              обработки и постоянному контролю ощущений клиента и реакции кожи.
            </p>
          </div>
        </div>
        <RfVacuum lang="ru" />
      </section>

      <section className="v2-sec" id="etapy">
        <div className="v2-wrap rf-steps-layout">
          <div className="rf-steps-head" data-reveal>
            <p className="v2-label">Этапы</p>
            <h2>Как проходит процедура?</h2>
            <BookBtn slug="rf-lifting" lang="ru" variant="outline">Записаться на процедуру</BookBtn>
            <figure className="v2-video rf-steps-video">
              <video
                src={`${IMG}/process.mp4`}
                poster={optimizedPhoto(`${IMG}/process-poster.jpg`, 640)}
                data-autoplay
                muted
                loop
                playsInline
                preload="none"
                aria-label="Видео процедуры RF-лифтинга"
              />
            </figure>
          </div>
          <ol className="v2-steps v2-steps-v">
            {steps.map(([title, text], i) => (
              <li key={title} data-reveal className={i === 2 ? "is-key" : ""} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="v2-step-dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="rezultat">
        <div className="v2-wrap rf-split">
          <div data-reveal>
            <p className="v2-label">Результат</p>
            <h2>Какие изменения можно ожидать после RF-лифтинга?</h2>
            <p className="v2-muted">
              RF-лифтинг направлен на улучшение качества кожи, поэтому оценивать его результат следует не только по
              мгновенным визуальным изменениям, но и по динамике состояния кожи в последующие недели.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">
              В зависимости от исходного состояния кожи и индивидуальной реакции на воздействие можно ожидать:
            </p>
            <ul className="v2-pain-grid rf-list">
              {expect.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="v2-fine">
              Некоторые изменения могут быть заметны вскоре после процедуры, однако процессы ремоделирования коллагена
              развиваются постепенно и для оценки окончательного результата необходимо время.
            </p>
            <p className="v2-callout">
              Следует учитывать, что RF-лифтинг не устраняет выраженный избыток кожи и не является альтернативой
              хирургической подтяжке при значительном птозе.
            </p>
          </div>
        </div>
        <ProcedureReviews slug="rf-lifting" lang="ru" />
      </section>

      <section className="v2-sec">
        <div className="v2-wrap v2-pain">
          <div data-reveal>
            <p className="v2-label">Показания</p>
            <h2>Кому может подойти процедура?</h2>
            <p className="v2-muted">
              Процедура может быть интересна как при появлении первых признаков старения, так и в рамках комплексного
              ухода за зрелой кожей.
            </p>
          </div>
          <div data-reveal>
            <p className="v2-list-intro">
              RF-лифтинг лица, шеи и декольте может рассматриваться при следующих эстетических запросах:
            </p>
            <ul className="v2-pain-grid">
              {suitable.map((item) => (
                <li key={item}>
                  <Check size={16} strokeWidth={2.4} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="v2-sec v2-soft" id="ogranicheniya">
        <div className="v2-wrap">
          <div className="rf-limits" data-reveal>
            <div className="rf-limits-icon" aria-hidden="true">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h2>Рекомендации и ограничения</h2>
              <p>
                Перед процедурой проводится оценка состояния кожи и уточняется информация о состоянии здоровья клиента.
              </p>
              <p>
                RF-лифтинг не проводится при наличии противопоказаний, в том числе при беременности, наличии
                кардиостимулятора и других электронных имплантируемых устройств, онкологических заболеваниях, активных
                инфекциях и воспалениях в зоне обработки, повреждениях кожи, а также при других состояниях, ограничивающих
                применение радиочастотного воздействия.
              </p>
              <p>
                При наличии металлических имплантов, хронических заболеваний, нарушений чувствительности или других
                медицинских особенностей возможность проведения процедуры определяется индивидуально с учётом инструкции
                производителя.
              </p>
              <p>
                После процедуры рекомендуется бережный уход за кожей и использование солнцезащитного средства (минимум
                SPF30).
              </p>
            </div>
          </div>
        </div>
      </section>

      <OtherProcedures slug="rf-lifting" lang="ru" />

      <section className="v2-final">
        <div className="v2-wrap v2-final-inner rf-final" data-reveal>
          <div>
            <h2>Забота о качестве кожи начинается с правильного подхода</h2>
            <p>
              RF-лифтинг лица, шеи и декольте в EPIL_TON Rīga — это комплексная аппаратная процедура для тех, кто хочет
              уделять внимание не только внешнему виду кожи, но и её структурным изменениям.
            </p>
            <p>
              Мы делаем акцент на индивидуальном подборе параметров, последовательной обработке всех трёх зон и
              реалистичном подходе к ожидаемому результату.
            </p>
            <p className="rf-final-cta">
              Запишитесь на RF-лифтинг лица, шеи и декольте и подарите своей коже профессиональный уход.
            </p>
          </div>
          <BookBtn slug="rf-lifting" lang="ru" variant="light">Записаться на процедуру</BookBtn>
        </div>
      </section>

      <LandingFooter slug="rf-lifting" lang="ru" />
    </main>
  );
}
