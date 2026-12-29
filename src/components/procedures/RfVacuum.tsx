import { Check, ChevronDown } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import { BookBtn } from "./LandingParts";
import { optimizedPhoto, Photo } from "./Photo";

const IMG = "/procedury/rf-lifting";

const copy = {
  ru: {
    title: "RF-лифтинг с вакуумом на аппарате VelaShape V9",
    lead: "Помимо классического RF-лифтинга на аппарате Alvi Prague PX-7000, у нас доступен RF-лифтинг лица, шеи и декольте с вакуумным воздействием на аппарате VelaShape V9.",
    text: "Особенность этой методики заключается в сочетании радиочастотной энергии и вакуумной стимуляции тканей. Два вида воздействия дополняют друг друга, позволяя работать не только с упругостью кожи, но и с её общим тонусом и внешним качеством.",
    book: "Записаться на RF с вакуумом",
    video: "Видео процедуры RF-лифтинга лица с вакуумом",
    photo: "Насадки аппарата VelaShape для RF-лифтинга с вакуумом",
    howTitle: "Как действуют RF и вакуум?",
    how: [
      "Радиочастотное воздействие (RF) обеспечивает контролируемый прогрев тканей, воздействует на коллагеновые структуры дермы и способствует процессам их последующего ремоделирования. Это направление работы с плотностью, эластичностью и упругостью кожи.",
      "Вакуумное воздействие обеспечивает контролируемое втягивание участка кожи в специальную манипулу. Механическая стимуляция сопровождается массажным эффектом, способствует локальной микроциркуляции и оказывает лимфодренажное воздействие.",
    ],
    benefitsTitle: "Какие преимущества даёт RF с вакуумом для лица?",
    benefitsText: "Сочетание двух технологий позволяет дополнить классический радиочастотный прогрев механической стимуляцией тканей.",
    benefitsIntro: "Процедура направлена на:",
    benefits: [
      "Улучшение упругости и эластичности кожи.",
      "Поддержку процессов обновления коллагеновых структур.",
      "Улучшение локальной микроциркуляции.",
      "Дополнительную механическую стимуляцию тканей.",
      "Лимфодренажный эффект, способствующий уменьшению отёчности.",
      "Улучшение визуального тонуса и общего качества кожи.",
    ],
    comboTitle: "Можно ли сочетать классический RF-лифтинг и RF с вакуумом?",
    combo: [
      "Да, можно не ограничиваться одной технологией. При отсутствии противопоказаний и с учётом индивидуальной реакции кожи специалист может составить комбинированный курс, чередуя классический RF-лифтинг на Alvi Prague PX-7000 и RF с вакуумным воздействием на VelaShape V9.",
      "Такой подход позволяет сочетать радиочастотное воздействие с дополнительной механической стимуляцией тканей. Последовательность процедур, количество сеансов и интервалы между ними подбираются индивидуально.",
      "Выбор методики зависит от исходного состояния кожи, особенностей обрабатываемой зоны и эстетических задач клиента.",
    ],
  },
  lv: {
    title: "RF liftings ar vakuumu ar aparātu VelaShape V9",
    lead: "Papildus klasiskajam RF liftingam ar aparātu Alvi Prague PX-7000 pie mums ir pieejams RF liftings sejai, kaklam un dekoltē ar vakuuma iedarbību, izmantojot aparātu VelaShape V9.",
    text: "Šīs metodes īpatnība ir radiofrekvences enerģijas un audu vakuuma stimulācijas apvienojums. Abi iedarbības veidi papildina viens otru, ļaujot strādāt ne tikai ar ādas tvirtumu, bet arī ar tās kopējo tonusu un vizuālo kvalitāti.",
    book: "Pierakstīties uz RF ar vakuumu",
    video: "Video: sejas RF liftinga procedūra ar vakuumu",
    photo: "VelaShape aparāta uzgaļi RF liftingam ar vakuumu",
    howTitle: "Kā iedarbojas RF un vakuums?",
    how: [
      "Radiofrekvences iedarbība (RF) nodrošina kontrolētu audu sasildīšanu, iedarbojas uz dermas kolagēna struktūrām un veicina to turpmākās remodelācijas procesus. Tas ir darbs ar ādas blīvumu, elastību un tvirtumu.",
      "Vakuuma iedarbība nodrošina kontrolētu ādas zonas ievilkšanu speciālā manipulā. Mehāniskajai stimulācijai ir masāžas efekts, tā veicina lokālo mikrocirkulāciju un nodrošina limfodrenāžas iedarbību.",
    ],
    benefitsTitle: "Kādas priekšrocības sejai sniedz RF ar vakuumu?",
    benefitsText: "Divu tehnoloģiju apvienojums ļauj papildināt klasisko radiofrekvences sasildīšanu ar audu mehānisko stimulāciju.",
    benefitsIntro: "Procedūras mērķis ir:",
    benefits: [
      "Uzlabot ādas tvirtumu un elastību.",
      "Atbalstīt kolagēna struktūru atjaunošanās procesus.",
      "Uzlabot lokālo mikrocirkulāciju.",
      "Nodrošināt papildu mehānisko audu stimulāciju.",
      "Sniegt limfodrenāžas efektu, kas palīdz mazināt pietūkumu.",
      "Uzlabot ādas vizuālo tonusu un kopējo kvalitāti.",
    ],
    comboTitle: "Vai var apvienot klasisko RF liftingu un RF ar vakuumu?",
    combo: [
      "Jā, nav jāaprobežojas ar vienu tehnoloģiju. Ja nav kontrindikāciju un ņemot vērā ādas individuālo reakciju, speciāliste var sastādīt kombinētu kursu, pārmaiņus veicot klasisko RF liftingu ar Alvi Prague PX-7000 un RF ar vakuuma iedarbību ar VelaShape V9.",
      "Šāda pieeja ļauj apvienot radiofrekvences iedarbību ar papildu mehānisko audu stimulāciju. Procedūru secība, seansu skaits un intervāli starp tiem tiek izvēlēti individuāli.",
      "Metodes izvēle ir atkarīga no ādas sākotnējā stāvokļa, apstrādājamās zonas īpatnībām un klienta estētiskajiem mērķiem.",
    ],
  },
} satisfies Record<Lang, unknown>;

export function RfVacuum({ lang }: { lang: Lang }) {
  const t = copy[lang];

  return (
    <div className="v2-wrap rf-vacuum" id="rf-vakuums">
      <div data-reveal>
        <h2>{t.title}</h2>
        <p className="v2-muted">{t.lead}</p>
        <p className="v2-muted">{t.text}</p>
        <BookBtn slug="rf-vakuums" lang={lang} variant="outline">
          {t.book}
        </BookBtn>
      </div>
      <div className="rf-vacuum-media" data-reveal>
        <video
          src={`${IMG}/vacuum.mp4`}
          poster={optimizedPhoto(`${IMG}/vacuum-poster.jpg`, 640)}
          width={576}
          height={1024}
          data-autoplay
          muted
          loop
          playsInline
          preload="none"
          aria-label={t.video}
        />
        <Photo
          src={`${IMG}/vacuum-device.jpg`}
          alt={t.photo}
          width={900}
          height={1400}
          sizes="(max-width: 1020px) 46vw, 280px"
        />
      </div>
      <div className="rf-more" data-reveal>
        <details>
          <summary>
            {t.howTitle}
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          {t.how.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </details>
        <details>
          <summary>
            {t.benefitsTitle}
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          <p>{t.benefitsText}</p>
          <p>{t.benefitsIntro}</p>
          <ul>
            {t.benefits.map((item) => (
              <li key={item}>
                <Check size={16} strokeWidth={2.4} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </details>
        <details>
          <summary>
            {t.comboTitle}
            <ChevronDown size={18} aria-hidden="true" />
          </summary>
          {t.combo.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </details>
      </div>
    </div>
  );
}
