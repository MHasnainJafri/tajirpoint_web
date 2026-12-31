import type { MarketingPlan } from "@/lib/api/plans";

/**
 * Urdu and Arabic for the plan cards. The plans API sends its text in English
 * (taglines, price wording, buttons, bullets), so the cards read it through
 * this list, keyed by the exact English string.
 *
 * A string that is not here (an admin edited the plan in the console) stays
 * English; the cards wrap API text in <bdi>, so it still reads in the right
 * order on a right-to-left page. Plan names (Light, Shop, Business,
 * Enterprise) are product names and stay as they are.
 *
 * When a plan's English text changes on the backend, add the new string here
 * in the same commit, or it shows in English on /ur and /ar.
 */
type Dict = Record<string, string>;

const UR: Dict = {
  // Taglines
  "Everything to open your shop": "دکان کھولنے کے لیے سب کچھ",
  "For a shop that sells every day": "روزانہ فروخت کرنے والی دکان کے لیے",
  "For businesses with several branches": "کئی برانچوں والے کاروبار کے لیے",
  "Chains and franchises": "چینز اور فرنچائزز",
  // Price wording
  "Free for 14 days": "14 دن مفت",
  "Free for 1 month": "ایک مہینہ مفت",
  "Free for 3 months": "ابتدائی پلان",
  Custom: "آپ کی ضرورت کے مطابق",
  // Buttons
  "Start free": "شروع کریں",
  "Choose Shop": "Shop منتخب کریں",
  "Choose Business": "Business منتخب کریں",
  "Contact us": "ہم سے رابطہ کریں",
  // Light
  "POS, receipts & barcode": "POS، رسیدیں اور بارکوڈ",
  "Up to 30 products": "30 پروڈکٹس تک",
  "100 orders a day": "روزانہ 100 آرڈرز",
  "2 staff logins": "عملے کے 2 لاگ اِن",
  "Customer & supplier khata": "گاہک اور سپلائر کا کھاتہ",
  "Works offline": "انٹرنیٹ کے بغیر بھی چلتا ہے",
  // Not in Light
  "AI phone ordering": "AI فون آرڈرنگ",
  "WhatsApp ordering": "واٹس ایپ آرڈرنگ",
  "Shopify & store sync": "Shopify اور آن لائن اسٹور سنک",
  "Online payment gateways": "آن لائن ادائیگی کے گیٹ ویز",
  "Online store & order page": "آن لائن اسٹور اور آرڈر پیج",
  // Shop
  "Everything in Light, no time limit": "Light کی ہر چیز، وقت کی کوئی حد نہیں",
  "Unlimited products & orders": "لامحدود پروڈکٹس اور آرڈرز",
  "Up to 5 staff logins": "عملے کے 5 لاگ اِن تک",
  "WhatsApp ordering & online payments": "واٹس ایپ آرڈرنگ اور آن لائن ادائیگیاں",
  "Every add-on available": "تمام ایڈ آنز دستیاب",
  // Business
  "Everything in Shop": "Shop کی ہر چیز",
  "Up to 5 branches & 20 users": "5 برانچیں اور 20 صارفین تک",
  "Purchasing & goods receipt": "خریداری اور مال کی وصولی",
  "Route dispatch & van sales": "روٹ ڈسپیچ اور وین سیلز",
  "Restaurant suite & kitchen display": "ریسٹورنٹ سوٹ اور کچن ڈسپلے",
  "Advanced reports & custom domain": "تفصیلی رپورٹس اور اپنا ڈومین",
  // The price list of 30 Dec 2026
  "For one shop: till, stock and khata": "ایک دکان کے لیے: ٹِل، اسٹاک اور کھاتہ",
  "For a growing business with a website": "ویب سائٹ کے ساتھ بڑھتے ہوئے کاروبار کے لیے",
  "Till with barcode and printed receipts": "بارکوڈ اور پرنٹ رسید کے ساتھ ٹِل",
  "Stock, purchases and supplier balances": "اسٹاک، خریداری اور سپلائر کا حساب",
  "Khata, expenses and daily sales report": "کھاتہ، اخراجات اور روزانہ سیل رپورٹ",
  "Unlimited products and sales": "لامحدود پروڈکٹس اور سیلز",
  "Works without internet": "انٹرنیٹ کے بغیر بھی چلتا ہے",
  "Add your own website when you want it": "جب چاہیں اپنی ویب سائٹ شامل کریں",
  "Your own website and online orders": "آپ کی اپنی ویب سائٹ اور آن لائن آرڈرز",
  "Accounting, attendance and payroll": "اکاؤنٹنگ، حاضری اور تنخواہیں",
  "Advanced reports and loyalty": "تفصیلی رپورٹس اور لائلٹی",
  "1 branch, 2 tills, up to 5 staff logins": "1 برانچ، 2 ٹِل، عملے کے 5 لاگ اِن تک",
  "Keeps selling without internet": "انٹرنیٹ کے بغیر بھی فروخت چلتی رہتی ہے",
  "2 branches, 4 tills, 20 staff logins": "2 برانچیں، 4 ٹِل، عملے کے 20 لاگ اِن",
  "Your own riders for online orders": "آن لائن آرڈرز کے لیے آپ کے اپنے رائیڈرز",
  "For a business with up to 4 branches": "4 برانچوں تک کے کاروبار کے لیے",
  "Everything in Business": "Business کی ہر چیز",
  "4 branches, 8 tills, 40 staff logins": "4 برانچیں، 8 ٹِل، عملے کے 40 لاگ اِن",
  "Website, accounting, payroll and riders included":
    "ویب سائٹ، اکاؤنٹنگ، تنخواہیں اور رائیڈرز شامل",
  "5 or more branches: contact us": "5 یا زیادہ برانچیں: ہم سے رابطہ کریں",
  "For one small restaurant or cafe": "ایک چھوٹے ریسٹورنٹ یا کیفے کے لیے",
  "Till, tables and printed kitchen tickets": "ٹِل، ٹیبلز اور پرنٹ کچن ٹکٹ",
  "Stock, purchases, khata and expenses": "اسٹاک، خریداری، کھاتہ اور اخراجات",
  "1 branch, 1 till, 5 staff logins": "1 برانچ، 1 ٹِل، عملے کے 5 لاگ اِن",
  "For up to 100 bills a day": "روزانہ 100 بلوں تک",
  "Add your own ordering website when you want it": "جب چاہیں اپنی آرڈرنگ ویب سائٹ شامل کریں",
  "Help on WhatsApp": "واٹس ایپ پر مدد",
  "For a busy restaurant, up to 2 branches": "مصروف ریسٹورنٹ کے لیے، 2 برانچوں تک",
  "Everything in Restaurant Basic": "Restaurant Basic کی ہر چیز",
  "Waiter app, kitchen screens and recipes": "ویٹر ایپ، کچن اسکرینز اور ریسیپیز",
  "Your own riders": "آپ کے اپنے رائیڈرز",
  "2 branches, 4 tills, 2 kitchen screens, 15 staff logins":
    "2 برانچیں، 4 ٹِل، 2 کچن اسکرینز، عملے کے 15 لاگ اِن",
  "For up to 300 bills a day": "روزانہ 300 بلوں تک",
  "Help on WhatsApp and phone": "واٹس ایپ اور فون پر مدد",
  "For restaurants with up to 4 branches": "4 برانچوں تک کے ریسٹورنٹس کے لیے",
  "Everything in Restaurant Standard": "Restaurant Standard کی ہر چیز",
  "Your own ordering website, no commission": "آپ کی اپنی آرڈرنگ ویب سائٹ، کوئی کمیشن نہیں",
  "Accounting, loyalty and advanced reports": "اکاؤنٹنگ، لائلٹی اور تفصیلی رپورٹس",
  "4 branches, 8 tills, 4 kitchen screens, 30 staff logins":
    "4 برانچیں، 8 ٹِل، 4 کچن اسکرینز، عملے کے 30 لاگ اِن",
  "For up to 800 bills a day": "روزانہ 800 بلوں تک",
  "Priority help": "ترجیحی مدد",
  "Choose Business Pro": "Business Pro منتخب کریں",
  "Choose Basic": "Basic منتخب کریں",
  "Choose Standard": "Standard منتخب کریں",
  "Custom integrations": "آپ کی ضرورت کے مطابق انٹیگریشنز",
  "Choose Pro": "Pro منتخب کریں",
  // Enterprise
  "Unlimited branches & users": "لامحدود برانچیں اور صارفین",
  "API access & custom integrations": "API رسائی اور آپ کی ضرورت کے مطابق انٹیگریشنز",
  "Migration assistance": "پرانا ڈیٹا منتقل کرنے میں مدد",
  "Dedicated support": "مخصوص سپورٹ",
  "Tailored pricing": "آپ کے مطابق قیمت",
};

const AR: Dict = {
  // Taglines
  "Everything to open your shop": "كل ما تحتاجه لافتتاح متجرك",
  "For a shop that sells every day": "لمتجر يبيع كل يوم",
  "For businesses with several branches": "للأنشطة التي لديها عدة فروع",
  "Chains and franchises": "السلاسل والامتيازات التجارية",
  // Price wording
  "Free for 14 days": "مجاني لمدة 14 يومًا",
  "Free for 1 month": "مجاني لمدة شهر",
  "Free for 3 months": "خطة البداية",
  Custom: "حسب الطلب",
  // Buttons
  "Start free": "ابدأ الآن",
  "Choose Shop": "اختر Shop",
  "Choose Business": "اختر Business",
  "Contact us": "تواصل معنا",
  // Light
  "POS, receipts & barcode": "نقطة بيع وإيصالات وباركود",
  "Up to 30 products": "حتى 30 منتجًا",
  "100 orders a day": "100 طلب يوميًا",
  "2 staff logins": "حسابا دخول للموظفين",
  "Customer & supplier khata": "دفتر الآجل للعملاء والموردين",
  "Works offline": "يعمل دون إنترنت",
  // Not in Light
  "AI phone ordering": "الطلب الهاتفي بالذكاء الاصطناعي",
  "WhatsApp ordering": "الطلب عبر واتساب",
  "Shopify & store sync": "مزامنة Shopify والمتاجر الإلكترونية",
  "Online payment gateways": "بوابات الدفع الإلكتروني",
  "Online store & order page": "متجر إلكتروني وصفحة طلبات",
  // Shop
  "Everything in Light, no time limit": "كل ما في Light دون حد زمني",
  "Unlimited products & orders": "منتجات وطلبات بلا حدود",
  "Up to 5 staff logins": "حتى 5 حسابات دخول للموظفين",
  "WhatsApp ordering & online payments": "الطلب عبر واتساب والدفع الإلكتروني",
  "Every add-on available": "جميع الإضافات متاحة",
  // Business
  "Everything in Shop": "كل ما في Shop",
  "Up to 5 branches & 20 users": "حتى 5 فروع و20 مستخدمًا",
  "Purchasing & goods receipt": "المشتريات واستلام البضائع",
  "Route dispatch & van sales": "توزيع المسارات والبيع المتنقل",
  "Restaurant suite & kitchen display": "حزمة المطاعم وشاشة المطبخ",
  "Advanced reports & custom domain": "تقارير متقدمة ونطاق خاص",
  // The price list of 30 Dec 2026
  "For one shop: till, stock and khata": "لمتجر واحد: نقطة بيع ومخزون ودفتر ديون",
  "For a growing business with a website": "لنشاط ينمو مع موقع إلكتروني",
  "Till with barcode and printed receipts": "نقطة بيع مع الباركود والإيصالات المطبوعة",
  "Stock, purchases and supplier balances": "المخزون والمشتريات وأرصدة الموردين",
  "Khata, expenses and daily sales report": "دفتر الديون والمصروفات وتقرير المبيعات اليومي",
  "Unlimited products and sales": "منتجات ومبيعات بلا حدود",
  "Works without internet": "يعمل دون إنترنت",
  "Add your own website when you want it": "أضف موقعك الخاص متى أردت",
  "Your own website and online orders": "موقعك الخاص والطلبات عبر الإنترنت",
  "Accounting, attendance and payroll": "المحاسبة والحضور والرواتب",
  "Advanced reports and loyalty": "تقارير متقدمة وبرنامج ولاء",
  "1 branch, 2 tills, up to 5 staff logins": "فرع واحد ونقطتا بيع وحتى 5 حسابات للموظفين",
  "Keeps selling without internet": "يستمر البيع دون إنترنت",
  "2 branches, 4 tills, 20 staff logins": "فرعان و4 نقاط بيع و20 حسابًا للموظفين",
  "Your own riders for online orders": "سائقوك الخاصون للطلبات عبر الإنترنت",
  "For a business with up to 4 branches": "لنشاط لديه حتى 4 فروع",
  "Everything in Business": "كل ما في Business",
  "4 branches, 8 tills, 40 staff logins": "4 فروع و8 نقاط بيع و40 حسابًا للموظفين",
  "Website, accounting, payroll and riders included": "الموقع والمحاسبة والرواتب والسائقون مشمولة",
  "5 or more branches: contact us": "5 فروع أو أكثر: تواصل معنا",
  "For one small restaurant or cafe": "لمطعم أو مقهى صغير واحد",
  "Till, tables and printed kitchen tickets": "نقطة بيع وطاولات وتذاكر مطبخ مطبوعة",
  "Stock, purchases, khata and expenses": "المخزون والمشتريات ودفتر الديون والمصروفات",
  "1 branch, 1 till, 5 staff logins": "فرع واحد ونقطة بيع واحدة و5 حسابات للموظفين",
  "For up to 100 bills a day": "حتى 100 فاتورة يوميًا",
  "Add your own ordering website when you want it": "أضف موقع طلباتك الخاص متى أردت",
  "Help on WhatsApp": "مساعدة عبر واتساب",
  "For a busy restaurant, up to 2 branches": "لمطعم مزدحم، حتى فرعين",
  "Everything in Restaurant Basic": "كل ما في Restaurant Basic",
  "Waiter app, kitchen screens and recipes": "تطبيق النادل وشاشات المطبخ والوصفات",
  "Your own riders": "سائقوك الخاصون",
  "2 branches, 4 tills, 2 kitchen screens, 15 staff logins":
    "فرعان و4 نقاط بيع وشاشتا مطبخ و15 حسابًا للموظفين",
  "For up to 300 bills a day": "حتى 300 فاتورة يوميًا",
  "Help on WhatsApp and phone": "مساعدة عبر واتساب والهاتف",
  "For restaurants with up to 4 branches": "لمطاعم لديها حتى 4 فروع",
  "Everything in Restaurant Standard": "كل ما في Restaurant Standard",
  "Your own ordering website, no commission": "موقع طلباتك الخاص، بلا عمولة",
  "Accounting, loyalty and advanced reports": "المحاسبة وبرنامج الولاء والتقارير المتقدمة",
  "4 branches, 8 tills, 4 kitchen screens, 30 staff logins":
    "4 فروع و8 نقاط بيع و4 شاشات مطبخ و30 حسابًا للموظفين",
  "For up to 800 bills a day": "حتى 800 فاتورة يوميًا",
  "Priority help": "مساعدة ذات أولوية",
  "Choose Business Pro": "اختر Business Pro",
  "Choose Basic": "اختر Basic",
  "Choose Standard": "اختر Standard",
  "Custom integrations": "تكاملات مخصصة",
  "Choose Pro": "اختر Pro",
  // Enterprise
  "Unlimited branches & users": "فروع ومستخدمون بلا حدود",
  "API access & custom integrations": "وصول API وتكاملات مخصصة",
  "Migration assistance": "مساعدة في نقل البيانات",
  "Dedicated support": "دعم مخصص",
  "Tailored pricing": "تسعير مخصص",
};

const DICTS: Record<string, Dict> = { ur: UR, ar: AR };

function tr(dict: Dict, text: string): string;
function tr(dict: Dict, text: string | null | undefined): string | null | undefined;
function tr(dict: Dict, text: string | null | undefined) {
  if (!text) return text;
  return dict[text.trim()] ?? text;
}

/** The plans with their API text in *locale* where this list knows it. */
export function localizePlans(plans: MarketingPlan[], locale: string): MarketingPlan[] {
  const dict = DICTS[locale];
  if (!dict) return plans;
  return plans.map((plan) => ({
    ...plan,
    tagline: tr(dict, plan.tagline),
    price: tr(dict, plan.price),
    price_display: tr(dict, plan.price_display),
    cta: tr(dict, plan.cta),
    bullets: plan.bullets.map((b) => tr(dict, b)),
    not_included: plan.not_included?.map((b) => tr(dict, b)),
  }));
}
