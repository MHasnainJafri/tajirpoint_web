/**
 * The fixed words on a guide page, per language. English everywhere except
 * the Urdu guides (TP-608), which read fully in Urdu.
 */
export interface GuideUi {
  home: string;
  blog: string;
  news: string;
  by: string;
  team: string;
  published: string;
  updated: string;
  minRead: (n: number) => string;
  inShort: string;
  shortAnswer: string;
  inThisGuide: string;
  onThisPage: string;
  questions: string;
  questionsToc: string;
  sources: string;
  sourcesNote: (date: string) => string;
  opensInNewTab: string;
  tryBrand: (brand: string) => string;
  tryBody: string;
  getStarted: string;
  callBack: string;
  usefulPages: string;
  moreFromBlog: string;
  ctaTitle: string;
  ctaBody: string;
  /** The link to the same guide in the other language. */
  otherLanguage: string;
}

const EN: GuideUi = {
  home: "Home",
  blog: "Blog",
  news: "News",
  by: "By",
  team: "team",
  published: "Published",
  updated: "Updated",
  minRead: (n) => `${n} min read`,
  inShort: "In short",
  shortAnswer: "Short answer",
  inThisGuide: "In this guide",
  onThisPage: "On this page",
  questions: "Questions people ask",
  questionsToc: "Questions",
  sources: "Sources",
  sourcesNote: (date) =>
    `Official pages, checked on ${date}. Rules change: always confirm the current rules with the authority or a tax adviser. This guide is general information, not legal or tax advice.`,
  opensInNewTab: "(opens in a new tab)",
  tryBrand: (brand) => `Try ${brand}`,
  tryBody: "We move your data from Excel or your old POS for free.",
  getStarted: "Get started",
  callBack: "Get a call back",
  usefulPages: "Useful pages",
  moreFromBlog: "More from the blog",
  ctaTitle: "We move your data for free.",
  ctaBody: "Talk to a person, see a demo on your own products, or start on your own today.",
  otherLanguage: "یہ گائیڈ اردو میں پڑھیں",
};

const UR: GuideUi = {
  home: "ہوم",
  blog: "بلاگ",
  news: "خبر",
  by: "تحریر:",
  team: "ٹیم",
  published: "شائع",
  updated: "اپ ڈیٹ",
  minRead: (n) => `${n} منٹ کا مطالعہ`,
  inShort: "مختصر",
  shortAnswer: "مختصر جواب",
  inThisGuide: "اس گائیڈ میں",
  onThisPage: "اس صفحے پر",
  questions: "لوگ کیا پوچھتے ہیں",
  questionsToc: "سوالات",
  sources: "ذرائع",
  sourcesNote: (date) =>
    `سرکاری صفحات، ${date} کو چیک کیے گئے۔ قواعد بدلتے رہتے ہیں: موجودہ قواعد ہمیشہ متعلقہ ادارے یا ٹیکس مشیر سے تصدیق کریں۔ یہ گائیڈ عام معلومات ہے، قانونی یا ٹیکس مشورہ نہیں۔`,
  opensInNewTab: "(نئے ٹیب میں کھلے گا)",
  tryBrand: (brand) => `${brand} آزمائیں`,
  tryBody: "ہم آپ کا ڈیٹا Excel یا پرانے POS سے مفت منتقل کرتے ہیں۔",
  getStarted: "شروع کریں",
  callBack: "کال بیک لیں",
  usefulPages: "کام کے صفحات",
  moreFromBlog: "بلاگ سے مزید",
  ctaTitle: "ہم آپ کا ڈیٹا مفت منتقل کرتے ہیں۔",
  ctaBody: "کسی سے بات کریں، اپنے پروڈکٹس پر ڈیمو دیکھیں، یا آج ہی خود شروع کریں۔",
  otherLanguage: "Read this guide in English",
};

export function guideUi(locale: string): GuideUi {
  return locale === "ur" ? UR : EN;
}

/** Urdu names for the categories that have Urdu guides; English otherwise. */
const UR_CATEGORIES: Record<string, string> = {
  "Credit & cash": "ادھار اور نقد",
  "Choosing a POS": "POS کا انتخاب",
  Stock: "اسٹاک",
};

export function categoryLabel(category: string, locale: string): string {
  return (locale === "ur" && UR_CATEGORIES[category]) || category;
}
