import type { Metadata } from "next";
import { fallbackContent, type Lang } from "@/data/fallbackContent";

export const siteUrl = "https://epiltonriga.lv";
export const ogImage = "/images/brand/og-image.png";

export const localePath = (lang: Lang, path = "") => {
  const clean = path.replace(/^\/+/, "");
  if (lang === "lv") return clean ? `/lv/${clean}` : "/lv";
  return clean ? `/${clean}` : "/";
};

export const ogLocale: Record<Lang, string> = { ru: "ru_LV", lv: "lv_LV" };

export const baseMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export function pageMetadata({
  lang,
  path = "",
  title,
  description,
  image = ogImage,
}: {
  lang: Lang;
  path?: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = localePath(lang, path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ru: localePath("ru", path),
        lv: localePath("lv", path),
        "x-default": localePath("ru", path),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "EPIL_TON",
      locale: ogLocale[lang],
      alternateLocale: [ogLocale[lang === "ru" ? "lv" : "ru"]],
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export const homeMetadata = (lang: Lang) =>
  pageMetadata({
    lang,
    title: fallbackContent.seo[lang].title,
    description: fallbackContent.seo[lang].description,
  });
