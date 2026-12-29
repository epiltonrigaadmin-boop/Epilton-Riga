"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IconCalendarCheck, IconHomeHeart, IconSparkles, IconUserCheck } from "@tabler/icons-react";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { fallbackContent, type Lang } from "@/data/fallbackContent";
import { ProceduresMenu, ProceduresMobileList } from "@/components/ProceduresMenu";
import { procedureHref, procedures, serviceProcedures } from "@/data/procedures";
import { fullPrice, priceSets } from "@/lib/fullPrice";
import { combineSetCategories, loadGoogleSheetsContent, type SiteContent } from "@/lib/googleSheets";
import type { CSSProperties, MouseEvent } from "react";

const sectionIds = ["home", "about", "services", "prices", "specialists", "booking", "contacts"];
const mapEmbedUrl = "https://www.google.com/maps?q=Kurzemes%20prospekts%2015b%2C%20Riga%2C%20Latvia&output=embed";
const initialContent = {
  ...fallbackContent,
  priceCategories: combineSetCategories(fallbackContent.priceCategories),
} as SiteContent;
const benefitIcons = [IconUserCheck, IconHomeHeart, IconSparkles, IconCalendarCheck];
const heroBrandImage = "/images/hero/hero-brand.png";
const siteUrl = "https://epiltonriga.lv";
const businessGeo = {
  latitude: 56.9623226,
  longitude: 24.0340146,
};
const introSources = {
  mobile: "/EPIL_TON_intro_mobile.html",
  tablet: "/EPIL_TON_intro_tablet.html",
  laptop: "/EPIL_TON_intro_laptop.html",
  desktop: "/EPIL_TON_intro_desktop.html",
};
const introSessionKey = "epil_ton_intro_seen";

function localized<T extends Record<Lang, unknown>>(item: T, lang: Lang) {
  return item[lang] as T[Lang];
}

const normalizeSearchText = (value: string) => value.trim().toLowerCase();

function priceCategoryMatchesService(serviceId: string, category: SiteContent["priceCategories"][number]) {
  const title = normalizeSearchText(`${category.ru} ${category.lv}`);

  switch (serviceId) {
    case "laser":
      return title.includes("лазер") || title.includes("lāzer");
    case "alvi_prague":
      return title.includes("alvi") || title.includes("prague");
    case "vela_body":
      return title.includes("vela") && !title.includes("лиц") && !title.includes("sej") && !title.includes("face");
    case "massage":
      return (title.includes("массаж") || title.includes("masāž")) && !title.includes("vela") && !title.includes("alvi");
    case "waxing":
      return title.includes("вакс") || title.includes("vaks");
    case "karboksiterapija":
      return title.includes("карбокси") || title.includes("karboksi");
    case "vela_face":
      return title.includes("vela") && (title.includes("лиц") || title.includes("sej") || title.includes("face"));
    case "sets":
      return title.includes("комплект") || title.includes("komplekt") || title.includes("izdev");
    default:
      return false;
  }
}

const imageWidths = [384, 640, 828, 1080];

const optimizedImage = (src: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

const canOptimize = (src: string) => src.startsWith("/") && /\.(png|jpe?g|webp)$/i.test(src);

function ImageBlock({
  src,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 760px) 92vw, 420px",
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  if (!src) {
    return (
      <div className={`image-placeholder is-visible ${className}`} aria-label={alt}>
        <Sparkles size={30} />
      </div>
    );
  }

  const optimized = canOptimize(src);

  return (
    <>
      <img
        className={className}
        src={optimized ? optimizedImage(src, 828) : src}
        srcSet={optimized ? imageWidths.map((w) => `${optimizedImage(src, w)} ${w}w`).join(", ") : undefined}
        sizes={optimized ? sizes : undefined}
        width={800}
        height={1000}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding={priority ? "sync" : "async"}
        onError={(event) => {
          event.currentTarget.style.display = "none";
          event.currentTarget.nextElementSibling?.classList.add("is-visible");
        }}
      />
      <div className={`image-placeholder ${className}`} aria-hidden="true">
        <Sparkles size={30} />
      </div>
    </>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M14.4 8.3h2.4V5h-3c-3.1 0-4.8 1.8-4.8 5v2H6.2v3.4H9V22h3.6v-6.6h3l.6-3.4h-3.6v-1.7c0-1.3.5-2 1.8-2Z"
      />
    </svg>
  );
}

function absoluteUrl(path: string) {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function buildLocalBusinessJsonLd(content: SiteContent, lang: Lang) {
  const seo = content.seo[lang];
  const pageUrl = lang === "ru" ? `${siteUrl}/ru` : `${siteUrl}/`;
  const openingHours = content.contacts.openingHours
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean);

  const sameAs = [content.links.instagram, content.links.facebook].filter(Boolean);
  const services = content.services.map((service) => {
    const item = localized(service, lang) as { title: string; description: string; price: string };

    return {
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: item.title,
        description: item.description,
        serviceType: item.title,
      },
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "EUR",
        description: item.price,
      },
      url: `${pageUrl}#services`,
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness"],
    "@id": `${siteUrl}/#localbusiness`,
    name: content.brand,
    url: pageUrl,
    inLanguage: lang,
    image: absoluteUrl(heroBrandImage),
    logo: absoluteUrl(content.logo.image_url),
    description: seo.description,
    telephone: content.contacts.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kurzemes prospekts 15b",
      addressLocality: "Riga",
      postalCode: "LV-1067",
      addressCountry: "LV",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessGeo.latitude,
      longitude: businessGeo.longitude,
    },
    hasMap: content.links.maps,
    areaServed: {
      "@type": "City",
      name: "Riga",
    },
    priceRange: "€€",
    sameAs,
    ...(openingHours.length ? { openingHours } : {}),
    makesOffer: services,
  };
}

export default function HomePage({ lang, initialContent: serverContent }: { lang: Lang; initialContent?: SiteContent }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePrice, setActivePrice] = useState(0);
  const [priceMenuOpen, setPriceMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [content, setContent] = useState<SiteContent>(serverContent ?? initialContent);
  const [aboutRevealed, setAboutRevealed] = useState(false);
  const [introMounted, setIntroMounted] = useState(false);
  const [introVisible, setIntroVisible] = useState(false);
  const [introLoaded, setIntroLoaded] = useState(false);
  const [introSrc, setIntroSrc] = useState(introSources.desktop);
  const aboutRef = useRef<HTMLElement>(null);

  const labels = content.labels[lang];
  const hero = content.hero[lang];
  const about = content.about[lang];
  const contacts = content.contacts[lang];
  const activeCategory = content.priceCategories[activePrice];
  const localBusinessJsonLd = useMemo(() => buildLocalBusinessJsonLd(content, lang), [content, lang]);

  const nav = useMemo(
    () =>
      content.nav[lang].map((label, index) => ({
        label,
        href: `#${sectionIds[index]}`,
      })),
    [content.nav, lang],
  );

  const closeMenu = () => setMenuOpen(false);

  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) {
      return;
    }

    const target = document.querySelector<HTMLElement>(href);

    if (!target) {
      return;
    }

    event.preventDefault();
    closeMenu();

    const headerOffset = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset - 12;

    window.history.pushState(null, "", href);
    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth",
    });
  };

  const handleServicePriceClick = (event: MouseEvent<HTMLAnchorElement>, serviceId: string) => {
    const priceIndex = content.priceCategories.findIndex((category) => priceCategoryMatchesService(serviceId, category));

    if (priceIndex >= 0) {
      setActivePrice(priceIndex);
      setPriceMenuOpen(false);
    }

    handleAnchorClick(event, "#prices");
  };

  const { sets, saving: setsSaving } = priceSets(content.priceCategories);

  const handleSetsClick = (event: MouseEvent<HTMLAnchorElement>, priceIndex: number) => {
    flushSync(() => {
      setActivePrice(priceIndex);
      setPriceMenuOpen(false);
    });
    handleAnchorClick(event, "#komplekti");
  };

  useEffect(() => {
    let active = true;

    loadGoogleSheetsContent().then((sheetsContent) => {
      if (active) {
        setContent(sheetsContent);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (activePrice >= content.priceCategories.length) {
      setActivePrice(0);
    }
  }, [activePrice, content.priceCategories.length]);

  useEffect(() => {
    const target = aboutRef.current;
    if (!target) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAboutRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.34 },
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let shouldShowIntro = true;

    try {
      shouldShowIntro = window.sessionStorage.getItem(introSessionKey) !== "true";

      if (shouldShowIntro) {
        window.sessionStorage.setItem(introSessionKey, "true");
      }
    } catch {
      shouldShowIntro = true;
    }

    if (!shouldShowIntro) {
      return;
    }

    setIntroLoaded(false);
    setIntroVisible(true);
    setIntroMounted(true);
  }, []);

  useEffect(() => {
    if (!introMounted) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [introMounted]);

  useEffect(() => {
    if (!introMounted) {
      return;
    }

    const updateIntroSource = () => {
      const width = window.innerWidth;
      const nextSrc =
        width <= 640
          ? introSources.mobile
          : width <= 1024
            ? introSources.tablet
            : width <= 1440
              ? introSources.laptop
              : introSources.desktop;

      setIntroSrc(nextSrc);
    };

    updateIntroSource();
    window.addEventListener("resize", updateIntroSource);

    return () => window.removeEventListener("resize", updateIntroSource);
  }, [introMounted]);

  useEffect(() => {
    if (!introMounted) {
      return;
    }

    const drawn = window.innerWidth <= 640 ? 1100 : 1500;
    const hold = introLoaded ? drawn : 2500;
    const fadeTimer = window.setTimeout(() => {
      setIntroVisible(false);
    }, hold);

    const unmountTimer = window.setTimeout(() => {
      setIntroMounted(false);
    }, hold + 400);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [introLoaded, introMounted]);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {introMounted ? (
        <div className={`intro-overlay ${introVisible ? "is-visible" : "is-hidden"}`} aria-hidden={!introVisible}>
          <div className="intro-frame">
            <iframe
              src={introSrc}
              title="EPIL_TON intro"
              loading="eager"
              scrolling="no"
              onLoad={() => setIntroLoaded(true)}
            />
          </div>
        </div>
      ) : null}

      <header className="site-header">
        <a
          className={`logo ${content.logo.image_url ? "logo-image" : ""}`}
          href="#home"
          aria-label="EPIL_TON"
          onClick={(event) => handleAnchorClick(event, "#home")}
        >
          {content.logo.image_url ? (
            <img
              src={content.logo.image_url}
              alt=""
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          ) : (
            <span>{content.logo.fallback}</span>
          )}
        </a>

        <nav className="desktop-nav" aria-label="Main">
          {nav.map((item, index) => (
            <Fragment key={item.href}>
              <a href={item.href} onClick={(event) => handleAnchorClick(event, item.href)}>
                {item.label}
              </a>
              {index === 2 ? <ProceduresMenu lang={lang} /> : null}
            </Fragment>
          ))}
        </nav>

        <div className="header-actions">
          <div className="lang-switch" aria-label="Language">
            {(["lv", "ru"] as Lang[]).map((code) => (
              <a
                key={code}
                className={lang === code ? "active" : ""}
                href={code === "ru" ? "/ru" : "/"}
                hrefLang={code}
                lang={code}
                aria-current={lang === code ? "page" : undefined}
                onClick={(event) => {
                  if (lang === code) {
                    event.preventDefault();
                    return;
                  }
                  event.currentTarget.href = (code === "ru" ? "/ru" : "/") + window.location.hash;
                }}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </div>
          <a className="button small" href="#prices" onClick={(event) => handleAnchorClick(event, "#prices")}>
            {labels.book}
          </a>
          <button className="icon-button mobile-only" onClick={() => setMenuOpen(true)} type="button" aria-label={labels.menu}>
            <Menu size={22} />
          </button>
        </div>

        <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
          <div className="mobile-menu-head">
            <span>{content.brand}</span>
            <button className="icon-button" onClick={() => setMenuOpen(false)} type="button" aria-label={labels.close}>
              <X size={22} />
            </button>
          </div>
          {nav.map((item, index) => (
            <Fragment key={item.href}>
              <a href={item.href} onClick={(event) => handleAnchorClick(event, item.href)}>
                {item.label}
              </a>
              {index === 2 ? <ProceduresMobileList lang={lang} onNavigate={closeMenu} /> : null}
            </Fragment>
          ))}
        </div>
      </header>

      <section className="hero section-band" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>
              <span>{hero.title}</span> <span className="hero-subtitle">{hero.subtitle}</span>
            </h1>
            <p className="hero-description">{hero.description}</p>
            <div className="tag-row">
              {procedures.map((procedure) => (
                <span key={procedure.slug}>{procedure[lang]}</span>
              ))}
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={18} /> {hero.address}
              </span>
              <span>
                <Star size={18} /> {hero.status}
              </span>
            </div>
            <div className="hero-buttons">
              <a className="button" href="#prices" onClick={(event) => handleAnchorClick(event, "#prices")}>
                {hero.primary}
              </a>
              <a className="button ghost" href="#services" onClick={(event) => handleAnchorClick(event, "#services")}>
                {hero.secondary}
              </a>
            </div>
          </div>
          <div className="hero-media">
            <ImageBlock src={heroBrandImage} alt={content.brand} priority sizes="(max-width: 760px) 92vw, 560px" />
          </div>
        </div>
      </section>

      <section className="section" id="about" ref={aboutRef}>
        <div className="container about-grid">
          <div className="about-media">
            <div className="about-logo-scene" aria-label={content.brand}>
              <img src={content.logo.image_url} alt={content.brand} />
            </div>
          </div>
          <div className={`about-copy ${aboutRevealed ? "is-visible" : ""}`}>
            <p className="eyebrow">{content.brand}</p>
            <h2>{about.title}</h2>
            {about.text.map((paragraph, index) => (
              <p className="soft-text" key={paragraph} style={{ "--reveal-index": index } as CSSProperties}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted" aria-labelledby="benefits-title">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{labels.benefits}</p>
            <h2 id="benefits-title">{content.benefitsHeading[lang]}</h2>
          </div>
          <div className="benefit-grid">
            {content.benefits.map((benefit, index) => {
              const [title, text] = benefit[lang];
              const BenefitIcon = benefitIcons[index] || IconSparkles;
              return (
                <article className="benefit-card" key={title}>
                  <div className="benefit-card-head">
                    <span className="benefit-icon">
                      <BenefitIcon size={22} stroke={1.7} />
                    </span>
                    <span className="benefit-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{labels.services}</p>
            <h2>{lang === "ru" ? "Процедуры для красоты и уверенности" : "Procedūras skaistumam un pārliecībai"}</h2>
          </div>
          <div className="service-grid">
            {content.services.map((service, index) => {
              const item = localized(service, lang) as { title: string; description: string; price: string };
              const procedureSlug = serviceProcedures[service.id];
              return (
                <article className={`service-card service-card-${index + 1} service-card-${service.id}`} key={item.title}>
                  <div className="service-image">
                    <ImageBlock src={service.image_url} alt={item.title} />
                  </div>
                  <div className="service-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    {procedureSlug ? (
                      <a className="service-more" href={procedureHref(procedureSlug, lang)}>
                        {lang === "ru" ? "Подробнее" : "Uzzināt vairāk"}
                        <span className="service-more-title">: {item.title}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    ) : null}
                    <div className="card-foot">
                      <strong>{item.price}</strong>
                      <a href="#prices" onClick={(event) => handleServicePriceClick(event, service.id)}>
                        {labels.book}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {sets.length ? (
            <div className="sets-line">
              <p>
                <strong>{lang === "ru" ? "В комплекте выгоднее" : "Komplektā izdevīgāk"}</strong>
                {setsSaving > 0 ? (
                  <span>
                    {lang === "ru"
                      ? `Несколько процедур вместе, экономия до ${setsSaving} €`
                      : `Vairākas procedūras kopā, ietaupījums līdz ${setsSaving} €`}
                  </span>
                ) : null}
              </p>
              <div>
                {sets.map((set) => (
                  <a key={set.ru} href="#prices" onClick={(event) => handleSetsClick(event, set.index)}>
                    {set[lang]} {lang === "ru" ? "от" : "no"} {set.from} €
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <section className="section muted" id="prices">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{labels.prices}</p>
            <h2>{lang === "ru" ? "Актуальные услуги и цены" : "Aktuālie pakalpojumi un cenas"}</h2>
          </div>
          <div className="price-shell">
            <button
              className="price-mobile-toggle"
              type="button"
              onClick={() => setPriceMenuOpen((open) => !open)}
              aria-expanded={priceMenuOpen}
              aria-controls="price-categories"
            >
              <span>{lang === "ru" ? "Выберите категорию" : "Izvēlieties kategoriju"}</span>
              <strong>{activeCategory[lang]}</strong>
              <ChevronDown size={20} />
            </button>
            <div className="price-tabs" id="price-categories" role="tablist" aria-label={labels.prices}>
              {content.priceCategories.map((category, index) => (
                <button
                  key={category.ru}
                  className={activePrice === index ? "active" : ""}
                  onClick={() => {
                    setActivePrice(index);
                    setPriceMenuOpen(false);
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activePrice === index}
                >
                  {category[lang]}
                </button>
              ))}
            </div>
            {content.priceCategories.map((category, categoryIndex) => (
            <div className="price-list" key={category.ru} hidden={categoryIndex !== activePrice}>
              {category.items.map((priceItem) => {
                const [ruName, lvName, price, duration, bookingUrl] = priceItem as [
                  string,
                  string,
                  string,
                  string,
                  string?,
                ];
                const isSection = ruName.startsWith("__section__:");
                if (isSection) {
                  return (
                    <div
                      className="price-subheading"
                      id={categoryIndex === activePrice && ruName === "__section__:Комплекты" ? "komplekti" : undefined}
                      key={`${ruName}-${lvName}`}
                    >
                      {lang === "ru" ? ruName.replace("__section__:", "") : lvName.replace("__section__:", "")}
                    </div>
                  );
                }

                const was = fullPrice(priceItem, category, content.priceCategories);

                return (
                <div className="price-row" key={`${ruName}-${duration}`}>
                  <div>
                    <h3>{lang === "ru" ? ruName : lvName}</h3>
                    {duration ? (
                      <span>
                        <Clock size={16} /> {duration}
                      </span>
                    ) : null}
                  </div>
                  <div className="price-value">
                    {was ? (
                      <s>
                        <em>{lang === "ru" ? "вместо" : "nevis"} </em>
                        {was}
                      </s>
                    ) : null}
                    <strong>{price}</strong>
                  </div>
                  <a className="button tiny" href={bookingUrl || content.links.booking} target="_blank" rel="noreferrer">
                    {labels.book}
                  </a>
                </div>
                );
              })}
            </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="specialists">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{labels.specialists}</p>
            <h2>{lang === "ru" ? "Мастера студии" : "Studijas meistari"}</h2>
          </div>
          <div className="specialist-grid">
            {content.specialists.map((specialist) => {
              const item = localized(specialist, lang) as { name: string; position: string; description: string };
              const specialistBookingUrl = (specialist as typeof specialist & { booking_url?: string }).booking_url;
              return (
                <article className="specialist-card" key={item.name}>
                  <div className="specialist-photo">
                    <ImageBlock src={specialist.image_url} alt={item.name} />
                  </div>
                  <div>
                    <span>{item.position}</span>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <a href={specialistBookingUrl || content.links.booking} target="_blank" rel="noreferrer">
                      {labels.book}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section muted" id="booking">
        <div className="container faq-grid">
          <div>
            <p className="eyebrow">{labels.faq}</p>
            <h2>{lang === "ru" ? "Ответы перед визитом" : "Atbildes pirms vizītes"}</h2>
          </div>
          <div className="faq-list">
            {content.faq.map((faq, index) => {
              const [question, answer] = faq[lang];
              const opened = openFaq === index;
              return (
                <article className={`faq-item ${opened ? "open" : ""}`} key={question}>
                  <button type="button" onClick={() => setOpenFaq(opened ? -1 : index)}>
                    {question}
                    <ChevronDown size={20} />
                  </button>
                  <p>{answer}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contacts">
        <div className="container contact-grid">
          <div>
            <p className="eyebrow">{contacts.title}</p>
            <h2>{contacts.subtitle}</h2>
            <div className="contact-list">
              <a href={content.links.maps} target="_blank" rel="noreferrer">
                <MapPin /> {content.contacts.address} ({lang === "ru" ? "район Иманта" : "Imanta"})
              </a>
              <a href={content.links.whatsapp} target="_blank" rel="noreferrer">
                <Phone /> {contacts.phoneLabel}: {content.contacts.phone}
              </a>
              <a href={content.links.instagram} target="_blank" rel="noreferrer">
                <Instagram /> {content.contacts.instagram}
              </a>
            </div>
            <div className="hero-buttons">
              <a className="button" href={content.links.booking} target="_blank" rel="noreferrer">
                {contacts.bookButton}
              </a>
              <a className="button ghost" href={content.links.maps} target="_blank" rel="noreferrer">
                {contacts.mapButton}
              </a>
            </div>
          </div>
          <div className="map-card">
            <iframe
              title="EPIL_TON Google Map"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a className="logo footer-logo" href="#home" onClick={(event) => handleAnchorClick(event, "#home")}>
              <span>{content.brand}</span>
            </a>
            <p>{contacts.footerText}</p>
          </div>
          <div>
            <h3>{labels.menu}</h3>
            {nav.slice(0, 5).map((item) => (
              <a key={item.href} href={item.href} onClick={(event) => handleAnchorClick(event, item.href)}>
                {item.label}
              </a>
            ))}
          </div>
          <div>
            <h3>{labels.services}</h3>
            {content.services.slice(0, 5).map((service) => (
              <a
                key={service[lang].title}
                href="#services"
                onClick={(event) => handleAnchorClick(event, "#services")}
              >
                {service[lang].title}
              </a>
            ))}
          </div>
          <div>
            <h3>{labels.follow}</h3>
            <div className="socials">
              <a href={content.links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                <Instagram />
              </a>
              <a href={content.links.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <MessageCircle />
              </a>
              <a href={content.links.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="container footer-credit">
          <span>Website by</span>
          <a href="https://bynarsia.com" target="_blank" rel="noreferrer">
            bynarsia.com
          </a>
        </div>
      </footer>
    </main>
  );
}
