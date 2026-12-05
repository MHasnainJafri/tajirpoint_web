/**
 * The white-label enquiry (/white-label): which offer the person wants and how
 * the extra answers travel. Pure, so the server action and a unit test can
 * share it.
 *
 * Like the partner enquiry there is no endpoint of its own: it goes through
 * the call-back request (`POST /api/v1/public/callback-request/`) with the
 * message starting "WHITE LABEL:", so the sales team sees in the console
 * Leads screen that it is a white-label enquiry. Pricing is agreed in a
 * meeting (owner, 5 Dec 2026), so the form asks only what that meeting needs.
 */

export const WHITE_LABEL_OFFERS = [
  { value: "restaurant", label: "My restaurant or chain, under my own brand" },
  { value: "platform", label: "My own ordering platform for many businesses" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export type WhiteLabelOffer = (typeof WHITE_LABEL_OFFERS)[number]["value"];

export const WHITE_LABEL_PREFIX = "WHITE LABEL:";

/** The label for an offer, or "" for an unknown value. */
export function whiteLabelOfferLabel(value: string): string {
  return WHITE_LABEL_OFFERS.find((o) => o.value === value)?.label ?? "";
}

/**
 * The message stored with the lead: the WHITE LABEL: line first (offer,
 * outlets, country), then whatever the person wrote. Capped well under the
 * 3000-character limit of the call-back message.
 */
export function whiteLabelMessage(input: {
  offer: string;
  outlets: string;
  area: string;
  message: string;
}): string {
  const offer = whiteLabelOfferLabel(input.offer) || "Not said";
  const outlets = input.outlets.trim().slice(0, 40) || "Not said";
  const area = input.area.trim().slice(0, 120) || "Not said";
  const head = `${WHITE_LABEL_PREFIX} ${offer} | Outlets: ${outlets} | Area: ${area}`;
  const body = input.message.trim().slice(0, 2500);
  return body ? `${head}\n\n${body}` : head;
}
