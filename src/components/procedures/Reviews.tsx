import { Quote, Star } from "lucide-react";
import type { Lang } from "@/data/fallbackContent";
import { procedureReviews } from "@/data/reviews";
import "./reviews.css";

const copy = {
  ru: {
    label: "Отзывы клиентов",
    title: "Что говорят после процедуры",
    note: "Из сообщений клиентов студии",
    message: "Отзыв клиента",
  },
  lv: {
    label: "Klientu atsauksmes",
    title: "Ko saka pēc procedūras",
    note: "No studijas klientu ziņām",
    message: "Klienta atsauksme",
  },
};

export function ProcedureReviews({ slug, lang }: { slug: string; lang: Lang }) {
  const items = procedureReviews[slug];
  if (!items?.length) return null;
  const t = copy[lang];
  const ordered = [...items].sort((a, b) => Number(b.lang === lang) - Number(a.lang === lang));

  return (
    <div className="v2-wrap rv-in">
      <div className="rv-head" data-reveal>
        <p className="v2-label">{t.label}</p>
        <h3>{t.title}</h3>
      </div>
      <div className="rv-list" data-reveal>
        {ordered.map((review, index) => (
          <figure className="rv-card" key={index}>
            <Quote className="rv-mark" size={18} strokeWidth={2.2} aria-hidden="true" />
            <blockquote lang={review.lang}>{review.text}</blockquote>
            <figcaption>
              {review.source === "google" ? (
                <>
                  <span className="rv-stars" aria-label="5/5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                  </span>
                  {review.author} · Google
                </>
              ) : (
                t.message
              )}
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="rv-note">{t.note}</p>
    </div>
  );
}
