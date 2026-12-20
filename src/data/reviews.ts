export type Review = {
  text: string;
  lang: "ru" | "lv";
  source: "google" | "message";
  author?: string;
};

export const procedureReviews: Record<string, Review[]> = {
  "velashape-v-nine": [
    {
      lang: "ru",
      source: "message",
      text:
        "Пока на эмоциях хотела написать. Мне оооочень понравилась процедура! Приятно удивлена, что массаж на всё тело. Чувствую себя в новой коже. Изначально очень скептически отнеслась к данному массажу (у меня так всегда, когда пробую что-то новое), но мне ооочень понравилось! Мастер очень приятна! Всегда спрашивала как чувствую себя.",
    },
    {
      lang: "ru",
      source: "message",
      text: "Спасибо большое, очень замечательно! Все очень понравилось! Буду записываться еще!",
    },
    {
      lang: "ru",
      source: "message",
      text: "Всё хорошо, спасибо большое! Теперь подумаю насчёт абонемента.",
    },
  ],
  lazerepilacija: [
    {
      lang: "lv",
      source: "message",
      text:
        "Biju patīkami pārsteigta par KOMFORTU. Meisterīte jautāja par sajūtām, lai rezultāts būtu labs jau no pirmās reizes. Kā arī, atbildēja uz visiem man interesējošiem jautājumiem. Noteikti atgriezīšos pie jums vēlreiz.",
    },
    {
      lang: "ru",
      source: "message",
      text:
        "Была у вас на лазерной эпиляции и массаже, и осталась очень довольна. Приятная атмосфера, в студии спокойно и комфортно. Процедуры прошли аккуратно и безболезненно, а результат стал заметен уже после первых посещений. Отдельный плюс — хорошие цены и удобное расположение.",
    },
    {
      lang: "ru",
      source: "message",
      text:
        "Студия очень ухоженная и уютная, комфортно там находиться! Мастера работают профессионально, так, чтобы было комфортно клиенту во время процедур и отвечают на все вопросы касательно процедур. Хочется возвращаться снова и снова, рекомендую!",
    },
  ],
  "alvi-prague-3-v-1": [
    {
      lang: "ru",
      source: "message",
      text:
        "Мне понравилась процедура, заботливая мастер которая уточняла о моих ощущениях, было понятно что мастер заинтересован как проходит процедура а не на автомате двигает руками. После процедуры я ещё какое то время ощущала теплом обработанные места. Я довольна, спасибо.",
    },
    {
      lang: "lv",
      source: "message",
      text: "Ak Dievs, tas bija supeeeer, beigās jau gandrīz aizmigu. Meistarīte vienkārši super!",
    },
    {
      lang: "ru",
      source: "message",
      text:
        "Да всё было очень хорошо комфортно всё понравилось. Сейчас по ощущениям как будто немного позанимался в зале особенно спина.",
    },
  ],
  karboksiterapija: [
    {
      lang: "ru",
      source: "message",
      text:
        "Я впервые попробовала карбокситерапию и мне очень понравилось. Кожа выглядит более свежей и гладкой. Хочу записаться на следующую процедуру.",
    },
    {
      lang: "lv",
      source: "message",
      text: "Liels paldies par divām burvīgām procedūrām! Viss bija brīnišķīgi, jūtos aprūpēta un lutināta.",
    },
    {
      lang: "lv",
      source: "google",
      author: "Solvita R-K",
      text:
        "Esmu bijusi jau vairākas reizes šajā salonā un arī turpmāk atgriezīšos. Meistarītes ir super rūpīgas, visu izstāsta, komunikācija IG ļoti patīkama. Šodien veicu sejas procedūru, no kuras baidījos, jo ir jūtīga/alerģiska āda, bet visus līdzekļus meistarītes pirms tam izpētīja un nomierināja, ka būs labi. Paldies par iedziļināšanos!",
    },
  ],
};
