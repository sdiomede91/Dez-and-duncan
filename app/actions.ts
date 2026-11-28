"use server";

import { Resend } from "resend";

export type SampleFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<"name" | "business" | "email" | "link" | "sells", string>>;
  values?: Record<string, string>;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(v: FormDataEntryValue | null, max = 500) {
  return String(v ?? "").trim().slice(0, max);
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function requestSamples(_prev: SampleFormState, formData: FormData): Promise<SampleFormState> {
  // Honeypot: real people never see or fill this field.
  if (clean(formData.get("company_site"))) return { status: "success" };

  const values = {
    name: clean(formData.get("name"), 120),
    business: clean(formData.get("business"), 160),
    email: clean(formData.get("email"), 200),
    link: clean(formData.get("link"), 300),
    sells: clean(formData.get("sells"), 2000),
  };

  const fieldErrors: SampleFormState["fieldErrors"] = {};
  if (!values.name) fieldErrors.name = "Please add your name.";
  if (!values.business) fieldErrors.business = "Please add your business name.";
  if (!values.email) fieldErrors.email = "Please add your email so we can send the samples.";
  else if (!EMAIL_RE.test(values.email)) fieldErrors.email = "That email doesn't look right. Check for typos.";
  if (!values.sells) fieldErrors.sells = "Tell us a little about what you sell.";

  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "A few things need a look before this can send.", fieldErrors, values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; sample request not sent.", { business: values.business });
    return {
      status: "error",
      message: "The form isn't connected yet. Please email dezandduncan@gmail.com instead.",
      values,
    };
  }

  const to = process.env.CONTACT_TO_EMAIL || "dezandduncan@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Dez & Duncan <onboarding@resend.dev>";

  const rows: [string, string][] = [
    ["Name", values.name],
    ["Business", values.business],
    ["Email", values.email],
    ["Website / Instagram", values.link || "(not given)"],
    ["What they sell", values.sells],
  ];

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: values.email,
      subject: `Free sample request: ${values.business}`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join("\n\n"),
      html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5;color:#391809">
        <h2 style="font-weight:600;margin:0 0 16px">New free sample request</h2>
        ${rows
          .map(
            ([k, v]) =>
              `<p style="margin:0 0 12px"><strong>${k}</strong><br>${escapeHtml(v).replace(/\n/g, "<br>")}</p>`,
          )
          .join("")}
        <p style="margin:20px 0 0;color:#6e4834;font-size:13px">Reply to this email to answer ${escapeHtml(values.name)} directly.</p>
      </div>`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Sample request email failed", err);
    return {
      status: "error",
      message: "Something went wrong on our end and your request didn't send. Please try again, or email dezandduncan@gmail.com.",
      values,
    };
  }

  return { status: "success", message: values.name.split(" ")[0] };
}
