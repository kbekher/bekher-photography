export const INQUIRY_TYPES = [
  "Commission / assignment",
  "Print purchase",
  "Licensing",
  "Collaboration",
  "Other",
] as const;

export const LIMITS = { name: 120, email: 254, message: 5000 } as const;
/** Submissions arriving sooner than this after the form rendered are bots. */
export const MIN_FILL_MS = 3000;

export type ContactField = "name" | "email" | "type" | "message";

export type ContactValues = {
  name: string;
  email: string;
  type: string;
  message: string;
};

export type ContactState = {
  status: "idle" | "error" | "success";
  /** Form-level message (send failure, spam rejection). */
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  /** Echoed back so a failed submit doesn't wipe what the visitor typed. */
  values?: ContactValues;
};

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

function str(v: unknown): string {
  return typeof v === "string" ? v : "";
}

export function validateContact(
  formData: FormData,
):
  | { ok: true; values: ContactValues }
  | { ok: false; errors: Partial<Record<ContactField, string>>; values: ContactValues } {
  const values: ContactValues = {
    name: str(formData.get("name")).trim(),
    email: str(formData.get("email")).trim(),
    type: str(formData.get("type")).trim(),
    message: str(formData.get("message")).trim(),
  };
  const errors: Partial<Record<ContactField, string>> = {};

  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length > LIMITS.name) errors.name = "Name is too long.";

  if (!values.email) errors.email = "Please enter your email.";
  else if (values.email.length > LIMITS.email || !EMAIL_RE.test(values.email))
    errors.email = "Please enter a valid email address.";

  if (!(INQUIRY_TYPES as readonly string[]).includes(values.type))
    errors.type = "Please choose an inquiry type.";

  if (!values.message) errors.message = "Please write a message.";
  else if (values.message.length > LIMITS.message)
    errors.message = `Message must be ${LIMITS.message} characters or fewer.`;

  return Object.keys(errors).length
    ? { ok: false, errors, values }
    : { ok: true, values };
}

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip CR/LF so user input can never inject headers via the subject. */
export function singleLine(s: string): string {
  return s.replace(/[\r\n]+/g, " ").trim();
}
