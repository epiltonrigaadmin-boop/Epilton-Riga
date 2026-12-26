import { fallbackContent, type Lang } from "@/data/fallbackContent";
import { procedureHref, procedures } from "@/data/procedures";
import { localePath, siteUrl } from "@/lib/seo";

const absolute = (path: string) => new URL(path, siteUrl).toString();

export function ProcedureSchema({ slug, lang }: { slug: string; lang: Lang }) {
  const procedure = procedures.find((item) => item.slug === slug);
  if (!procedure) return null;

  const name = procedure[lang];
  const url = absolute(procedureHref(slug, lang));
  const homeUrl = absolute(localePath(lang));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name,
        serviceType: name,
        url,
        image: absolute(`/images/og/${slug}.jpg`),
        areaServed: { "@type": "City", name: "Riga" },
        provider: {
          "@type": "BeautySalon",
          "@id": `${siteUrl}/#localbusiness`,
          name: fallbackContent.brand,
          url: homeUrl,
          telephone: fallbackContent.contacts.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress: "Kurzemes prospekts 15b",
            addressLocality: "Riga",
            postalCode: "LV-1067",
            addressCountry: "LV",
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: fallbackContent.brand, item: homeUrl },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  );
}
