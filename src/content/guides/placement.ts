/**
 * Which guides each page links to in its "Related guides" block
 * (components/marketing/guides/RelatedGuides.tsx). The guides are the site's
 * most useful pages and were reached almost only from the footer and the
 * /guides hub (SEO audit 4 Nov 2026); these links carry visitors and crawl
 * weight to them from the pages people land on. Order = order on the page.
 */
export const GUIDE_PLACEMENT: Readonly<Record<string, readonly string[]>> = {
  "/pricing": ["choose-restaurant-pos", "best-pos-software-pakistan", "excel-to-pos"],

  "/business/restaurants": [
    "choose-restaurant-pos",
    "restaurant-food-cost",
    "pra-srb-pos-integration",
  ],
  "/business/cafes-bakeries": [
    "restaurant-food-cost",
    "choose-restaurant-pos",
    "restaurant-opening-checklist",
  ],
  "/business/cloud-kitchens": [
    "restaurant-food-cost",
    "choose-restaurant-pos",
    "restaurant-opening-checklist",
  ],
  "/business/grocery-kiryana": ["kiryana-store-software", "digital-khata", "stock-counting"],
  "/business/retail-fashion": ["stock-counting", "excel-to-pos", "fbr-pos-integration"],
  "/business/pharmacy": ["stock-counting", "fbr-pos-integration"],
  "/business/electronics-mobile": ["stock-counting", "digital-khata"],
  "/business/distributors-wholesale": ["van-sales-distribution", "digital-khata", "stock-counting"],
  "/business/furniture-home": ["excel-to-pos", "digital-khata"],
  "/business/factories-mills": ["stock-counting", "digital-khata"],
  "/business/salons-services": ["excel-to-pos", "digital-khata"],
  "/business/transport-delivery": ["excel-to-pos"],

  "/features/e-invoicing": ["fbr-pos-integration"],
  "/features/billing": ["excel-to-pos", "choose-restaurant-pos", "best-pos-software-pakistan"],
  "/features/khata": ["digital-khata"],
  "/features/inventory": ["stock-counting", "restaurant-food-cost", "excel-to-pos"],
  "/features/accounting": ["excel-to-pos", "digital-khata"],
  "/features/offline": ["choose-restaurant-pos"],
  "/features/van-sales": ["digital-khata", "stock-counting"],

  // One job per page (TP-606, 19 Dec 2026): /pk/restaurants sells the product,
  // the comparison compares vendors, the checklist explains how to choose.
  "/pk/restaurants": [
    "best-pos-software-pakistan",
    "choose-restaurant-pos",
    "pra-srb-pos-integration",
  ],
  "/pk/laptop-shops": ["best-pos-software-pakistan", "stock-counting", "fbr-pos-integration"],
  "/pk/mobile-shops": ["best-pos-software-pakistan", "stock-counting", "digital-khata"],

  "/pk": ["best-pos-software-pakistan", "fbr-pos-integration", "digital-khata"],
  "/pk/lahore": ["best-pos-software-pakistan", "pra-srb-pos-integration", "fbr-pos-integration"],
  "/pk/karachi": ["best-pos-software-pakistan", "pra-srb-pos-integration", "fbr-pos-integration"],
  "/pk/islamabad-rawalpindi": [
    "best-pos-software-pakistan",
    "pra-srb-pos-integration",
    "fbr-pos-integration",
  ],
  "/pk/faisalabad": [
    "best-pos-software-pakistan",
    "pra-srb-pos-integration",
    "fbr-pos-integration",
  ],
  "/pk/punjab": ["pra-srb-pos-integration", "fbr-pos-integration", "best-pos-software-pakistan"],
  "/pk/sindh": ["pra-srb-pos-integration", "fbr-pos-integration", "best-pos-software-pakistan"],
  "/pk/khyber-pakhtunkhwa": [
    "fbr-pos-integration",
    "best-pos-software-pakistan",
    "choose-restaurant-pos",
  ],
  "/pk/peshawar": ["best-pos-software-pakistan", "fbr-pos-integration", "choose-restaurant-pos"],
  "/pk/sialkot": ["stock-counting", "digital-khata", "fbr-pos-integration"],
  "/uk": ["choose-restaurant-pos", "restaurant-food-cost", "restaurant-opening-checklist"],

  "/compare/tajirpoint-vs-paper-khata": ["digital-khata", "excel-to-pos"],
  "/compare/tajirpoint-vs-excel": ["excel-to-pos", "stock-counting"],
  "/compare/tajirpoint-vs-cash-register": ["excel-to-pos", "stock-counting"],
  "/compare/tajirpoint-vs-corn-pos": [
    "best-pos-software-pakistan",
    "pra-srb-pos-integration",
    "fbr-pos-integration",
  ],
  "/compare/tajirpoint-vs-oscar": [
    "best-pos-software-pakistan",
    "pra-srb-pos-integration",
    "fbr-pos-integration",
  ],
  "/compare/tajirpoint-vs-moneypex": [
    "best-pos-software-pakistan",
    "fbr-pos-integration",
    "choose-restaurant-pos",
  ],
  "/compare/tajirpoint-vs-hysabone": [
    "best-pos-software-pakistan",
    "fbr-pos-integration",
    "digital-khata",
  ],
  "/compare/tajirpoint-vs-foodics": ["choose-restaurant-pos", "restaurant-opening-checklist"],
  "/compare/tajirpoint-vs-loyverse": ["choose-restaurant-pos", "stock-counting"],
  "/compare/tajirpoint-vs-square": ["choose-restaurant-pos", "stock-counting"],

  "/tools/food-cost-calculator": ["restaurant-food-cost", "stock-counting"],
  "/tools/profit-margin-calculator": ["restaurant-food-cost", "excel-to-pos"],
  "/tools/break-even-calculator": ["restaurant-food-cost", "restaurant-opening-checklist"],

  "/extensions/fbr-integration": ["fbr-pos-integration"],
  "/extensions/route-dispatch": ["van-sales-distribution", "digital-khata"],
  "/extensions/restaurant": [
    "choose-restaurant-pos",
    "restaurant-food-cost",
    "restaurant-opening-checklist",
  ],
  "/extensions/restaurant-toolbox": ["restaurant-food-cost", "choose-restaurant-pos"],
  "/extensions/cloud-kitchen": ["restaurant-food-cost", "choose-restaurant-pos"],
};
