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
  { slug: "alvi-prague-3-v-1", ru: "Аппаратный массаж Alvi Prague 3 в 1", lv: "Alvi Prague aparātmasāža 3 vienā" },
  { slug: "velashape-v-nine", ru: "VelaShape V-NINE для тела", lv: "VelaShape V-NINE ķermenim" },
  { slug: "rf-lifting", ru: "RF-лифтинг лица, шеи и декольте", lv: "RF liftings sejai, kaklam un dekoltē" },
  { slug: "karboksiterapija", ru: "Карбокситерапия", lv: "Karboksiterapija" },
  { slug: "lazerepilacija", ru: "Лазерная эпиляция", lv: "Lāzerepilācija" },
];

export const serviceProcedures: Record<string, string> = {
  laser: "lazerepilacija",
  alvi_prague: "alvi-prague-3-v-1",
  vela_body: "velashape-v-nine",
  vela_face: "rf-lifting",
  karboksiterapija: "karboksiterapija",
};

export const procedureHref = (slug: string, lang: "ru" | "lv" = "ru") =>
  lang === "ru" ? `/ru/procedury/${slug}` : `/procedury/${slug}`;
