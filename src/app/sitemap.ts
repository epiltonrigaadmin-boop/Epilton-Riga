import type { MetadataRoute } from "next";
import { procedures } from "@/data/procedures";
import { localePath, siteUrl } from "@/lib/seo";

const paths = ["", ...procedures.map((item) => `procedury/${item.slug}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return paths.flatMap((path) => {
    const languages = {
      ru: `${siteUrl}${localePath("ru", path)}`,
      lv: `${siteUrl}${localePath("lv", path)}`,
    };

    return (["ru", "lv"] as const).map((lang) => ({
      url: languages[lang],
      lastModified,
      changeFrequency: "monthly" as const,
      priority: path ? 0.8 : 1,
      alternates: { languages },
    }));
  });
}
