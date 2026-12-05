"use server";

import { submitCallbackRequest, type CallbackState } from "@/components/marketing/callback/actions";
import { whiteLabelMessage } from "./white-label-request";

/**
 * White-label enquiry: the call-back request with the message prefixed
 * "WHITE LABEL:" (see white-label-request.ts). Reuses the call-back action
 * whole — validation, honeypot, backend endpoint and fallback — so the lead
 * lands in the console Leads screen like every other lead.
 */
export async function submitWhiteLabelRequest(
  prev: CallbackState | undefined,
  formData: FormData
): Promise<CallbackState> {
  const s = (k: string) => {
    const v = formData.get(k);
    return typeof v === "string" ? v : "";
  };
  const data = new FormData();
  for (const [k, v] of formData.entries()) data.append(k, v);
  data.set(
    "message",
    whiteLabelMessage({
      offer: s("offer"),
      outlets: s("outlets"),
      area: s("area"),
      message: s("message"),
    })
  );
  // A white-label buyer may run many kinds of business: no single type.
  data.set("business_type", "");
  return submitCallbackRequest(prev, data);
}
