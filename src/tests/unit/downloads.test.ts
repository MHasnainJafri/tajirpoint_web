import { describe, expect, it } from "vitest";
import { brand } from "@/lib/config/brand";
import { MOBILE_APPS } from "@/lib/marketing/downloads";

describe("Google Play links", () => {
  it("each app links to its own listing, or to none", () => {
    for (const app of MOBILE_APPS) {
      if (!app.play) continue;
      const url = new URL(app.play);
      expect(url.origin + url.pathname, app.id).toBe("https://play.google.com/store/apps/details");
      expect(url.searchParams.get("id"), app.id).toBe(app.androidId);
    }
  });

  it("the brand setting and the downloads page have the same POS listing", () => {
    expect(brand.androidAppUrl).toBe(MOBILE_APPS.find((a) => a.id === "pos")?.play);
  });
});
