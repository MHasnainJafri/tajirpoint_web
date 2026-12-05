"use server";

import { z } from "zod";
import { getBusiness } from "@/lib/marketing/businesses";
import { attributionFromForm, normalizePhone } from "@/lib/marketing/demo";
import { phoneFromForm } from "@/lib/marketing/phone";
import { SEND_FAILED, SERVER_UNREACHABLE } from "@/lib/marketing/contact-fallback";
import { API_BASE, forwardHeaders } from "@/lib/marketing/lead-request";

export type ContactState = {
  ok?: boolean;
  error?: string;
  fields?: Partial<Record<"name" | "email" | "phone" | "message", string>>;
  businessType?: string;
};

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().max(200).email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .default("")
    .refine((v) => v === "" || normalizePhone(v) !== "", "Please check the phone number.")
    .transform((v) => (v ? normalizePhone(v) : "")),
  business_type: z.string().trim().default(""),
  message: z.string().trim().min(5, "Please write a short message.").max(5000),
  company: z.string().default(""),
});

export async function submitContact(
  _prev: ContactState | undefined,
  formData: FormData
): Promise<ContactState> {
  const get = (k: string) => {
    const v = formData.get(k);
    return typeof v === "string" ? v : "";
  };
  const parsed = ContactSchema.safeParse({
    name: get("name"),
    email: get("email"),
    phone: phoneFromForm(formData).phone,
    business_type: get("business_type"),
    message: get("message"),
    company: get("company"),
  });
  if (!parsed.success) {
    const fields: ContactState["fields"] = {};
    for (const issue of parsed.error.issues) {
      const k = issue.path[0] as keyof NonNullable<ContactState["fields"]>;
      if (k && !fields[k]) fields[k] = issue.message;
    }
    return { error: "Please check the highlighted fields.", fields };
  }
  const data = parsed.data;
  const business = getBusiness(data.business_type);
  const businessType = business ? business.slug : data.business_type === "other" ? "other" : "";

  // Honeypot: look successful, send nothing.
  if (data.company) return { ok: true, businessType };

  try {
    // Stored as a Lead (kind=contact) before the team is emailed, so the
    // console's Leads list has it even when the email fails. Same headers as
    // the demo and call-back forms (visitor IP for the throttle, user agent
    // for the bot check).
    const res = await fetch(`${API_BASE}/api/v1/public/contact/`, {
      method: "POST",
      headers: await forwardHeaders(),
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        // The endpoint accepts a fixed list of labels; the catalog maps each
        // business to one of them.
        business: business?.contactLabel ?? (data.business_type === "other" ? "Other" : ""),
        subject: "Website contact form",
        message: data.message,
        company: "",
        ...attributionFromForm(formData),
      }),
      cache: "no-store",
    });
    if (!res.ok) {
      return {
        error: SEND_FAILED,
      };
    }
    return { ok: true, businessType };
  } catch {
    return {
      error: SERVER_UNREACHABLE,
    };
  }
}
