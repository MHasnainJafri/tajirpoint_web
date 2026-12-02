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
  "/business/grocery-kiryana": ["digital-khata", "stock-counting", "excel-to-pos"],
  "/business/retail-fashion": ["stock-counting", "excel-to-pos", "fbr-pos-integration"],
  "/business/pharmacy": ["stock-counting", "fbr-pos-integration"],
  "/business/electronics-mobile": ["stock-counting", "digital-khata"],
  "/business/distributors-wholesale": ["digital-khata", "stock-counting"],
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

  "/pos/pakistan/restaurants": [
    "pra-srb-pos-integration",
    "choose-restaurant-pos",
    "restaurant-food-cost",
  ],
  "/pos/pakistan/laptop-shops": [
    "best-pos-software-pakistan",
    "stock-counting",
    "fbr-pos-integration",
  ],
  "/pos/pakistan/mobile-shops": ["best-pos-software-pakistan", "stock-counting", "digital-khata"],

  "/pos/pakistan": ["best-pos-software-pakistan", "fbr-pos-integration", "digital-khata"],
  "/pos/lahore": ["best-pos-software-pakistan", "pra-srb-pos-integration", "fbr-pos-integration"],
  "/pos/karachi": ["best-pos-software-pakistan", "pra-srb-pos-integration", "fbr-pos-integration"],
  "/pos/islamabad-rawalpindi": [
    "best-pos-software-pakistan",
    "pra-srb-pos-integration",
    "fbr-pos-integration",
  ],
  "/pos/faisalabad": [
    "best-pos-software-pakistan",
    "pra-srb-pos-integration",
    "fbr-pos-integration",
  ],
  "/pos/punjab": ["pra-srb-pos-integration", "fbr-pos-integration", "best-pos-software-pakistan"],
  "/pos/sindh": ["pra-srb-pos-integration", "fbr-pos-integration", "best-pos-software-pakistan"],
  "/pos/khyber-pakhtunkhwa": [
    "fbr-pos-integration",
    "best-pos-software-pakistan",
    "choose-restaurant-pos",
  ],
  "/pos/peshawar": ["best-pos-software-pakistan", "fbr-pos-integration", "choose-restaurant-pos"],
  "/pos/sialkot": ["stock-counting", "digital-khata", "fbr-pos-integration"],
  "/pos/uk": ["choose-restaurant-pos", "restaurant-food-cost", "restaurant-opening-checklist"],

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
  "/extensions/restaurant": [
    "choose-restaurant-pos",
    "restaurant-food-cost",
    "restaurant-opening-checklist",
  ],
  "/extensions/restaurant-toolbox": ["restaurant-food-cost", "choose-restaurant-pos"],
  "/extensions/cloud-kitchen": ["restaurant-food-cost", "choose-restaurant-pos"],
};
