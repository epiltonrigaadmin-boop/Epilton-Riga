export type ProcedureLink = {
  slug: string;
  ru: string;
  lv: string;
};

export const procedureMenuLabel = {
  ru: "Процедуры",
  lv: "Procedūras",
};

export const procedures: ProcedureLink[] = [
  { slug: "lazerepilacija", ru: "Лазерная эпиляция", lv: "Lāzerepilācija" },
  { slug: "karboksiterapija", ru: "Карбокситерапия", lv: "Karboksiterapija" },
  { slug: "rf-lifting", ru: "RF-лифтинг лица, шеи и декольте", lv: "RF liftings sejai, kaklam un dekoltē" },
];

export const procedureHref = (slug: string, lang: "ru" | "lv" = "ru") =>
  lang === "lv" ? `/lv/procedury/${slug}` : `/procedury/${slug}`;
