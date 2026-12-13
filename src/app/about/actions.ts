"use server";

import nodemailer from "nodemailer";
import {
  MIN_FILL_MS,
  escapeHtml,
  singleLine,
  validateContact,
  type ContactState,
} from "./contact-validation";

const GENERIC_FAILURE =
  "Something went wrong and your message was not sent. Please try again later or email me directly.";

export async function sendInquiry(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field. Pretend success so
  // bots get no signal to adapt to.
  const honeypot = formData.get("website");
  if (typeof honeypot === "string" && honeypot.trim() !== "") {
    return { status: "success" };
  }

  const result = validateContact(formData);

  // Timing check: the client stamps the render time on mount. A missing stamp
  // (no-JS visitor) is allowed through; the honeypot still applies.
  const stamp = Number(formData.get("rendered_at"));
  if (Number.isFinite(stamp) && stamp > 0 && Date.now() - stamp < MIN_FILL_MS) {
    return {
      status: "error",
      message: "That was a little fast. Please wait a moment and try again.",
      values: result.values,
    };
  }

  if (!result.ok) {
    return { status: "error", errors: result.errors, values: result.values };
  }
  const { name, email, type, message } = result.values;

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  const host = process.env.SMTP_HOST || "smtp.hostinger.com";
  const port = Number(process.env.SMTP_PORT) || 465;
  const from = process.env.CONTACT_FROM || SMTP_USER;

  if (!SMTP_USER || !SMTP_PASS || !CONTACT_TO || !from) {
    console.error("[contact] Missing SMTP_USER, SMTP_PASS or CONTACT_TO env var.");
    return { status: "error", message: GENERIC_FAILURE, values: result.values };
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: `"${singleLine(name).replace(/["\\]/g, "")}" <${from}>`,
      replyTo: email,
      to: CONTACT_TO,
      subject: singleLine(`Work inquiry — ${type} — ${name}`),
      text: `Name: ${name}\nEmail: ${email}\nType: ${type}\n\n${message}`,
      html:
        `<p><strong>Name:</strong> ${escapeHtml(name)}</p>` +
        `<p><strong>Email:</strong> ${escapeHtml(email)}</p>` +
        `<p><strong>Type:</strong> ${escapeHtml(type)}</p>` +
        `<p><strong>Message:</strong></p>` +
        `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    });
  } catch (err) {
    console.error("[contact] SMTP send failed:", err);
    return { status: "error", message: GENERIC_FAILURE, values: result.values };
  }

  return { status: "success" };
}
