// Real client facts only (veon/client.json). Nothing here may point to the client's current domain.
export const NBSP = "\u00A0";

export const contacts = {
  phoneHref: "tel:+380671196382",
  phoneText: ["+38", "067", "119", "63", "82"].join(NBSP),
  email: "feast.every.day@gmail.com",
  emailHref: "mailto:feast.every.day@gmail.com",
  instagram: "https://www.instagram.com/wedding.dday/",
  instagramHandle: "@wedding.dday",
  youtube: "https://www.youtube.com/@tamadaKievnasvadbu",
  address: `Берестейський просп.,${NBSP}1, Київ,${NBSP}03057`,
};

export const SOON = "Розділ у розробці";

export const nav = [
  { href: "#formaty", label: "Формати" },
  { href: "#yak-pratsiuiemo", label: "Як працюємо" },
  { href: "#pidriadnyky", label: "Підрядники" },
  { href: "#pytannia", label: "Питання" },
  { href: "#kontakty", label: "Контакти" },
];

// «Стрічка вечора»: five fields of the evening, each an anchor to its section.
export const evening = [
  { href: "#formaty", label: "Формати", tone: "sky" },
  { href: "#yak-pratsiuiemo", label: "Як працюємо", tone: "noon" },
  { href: "#pidriadnyky", label: "Підрядники і ціни", tone: "copper" },
  { href: "#video", label: "Відео", tone: "dusk" },
  { href: "#pytannia", label: "Питання і контакти", tone: "night" },
] as const;

const n = (s: string) => s.replace(/ /g, NBSP);

// Price guides: B-F009, B-F010, products_services. Shown only as «орієнтир».
export const prices = [
  { cat: "Ведучі на весілля", price: n("8 000–30 000"), unit: "грн", note: "загальний діапазон категорії" },
  { cat: "Ведучі у Києві", price: n("10 000–40 000"), unit: "грн", note: n("базовий рівень 10 000–20 000, досвідчені 20 000–40 000") },
  { cat: "Фотографи у Києві", price: n("4 000–20 000"), unit: "грн", note: n("повний день 10 000–20 000") },
  { cat: "Відеографи", price: n("від ~6 000–10 000"), unit: "грн", note: "за коротку зйомку" },
];
export const pricesOnRequest = ["Музиканти і DJ", "Ресторани", "Декор"];
