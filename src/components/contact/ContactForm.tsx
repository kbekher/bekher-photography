"use client";

import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { sendInquiry } from "@/app/about/actions";
import {
  INQUIRY_TYPES,
  LIMITS,
  type ContactField,
  type ContactState,
} from "@/app/about/contact-validation";
import PillButton from "@/components/ui/PillButton";

const INITIAL: ContactState = { status: "idle" };

// 16px on mobile stops iOS Safari zooming on focus; back to the site's 15px
// from `sm` up.
const FIELD =
  "block w-full rounded-none border-0 border-b border-fg bg-transparent px-0 py-[6px] text-left " +
  "text-[16px] sm:text-[15px] focus:outline-none focus-visible:outline-none " +
  "focus:border-b-2 aria-[invalid=true]:border-b-2";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <PillButton as="button" type="submit" disabled={pending} className="mt-8 self-center">
      {pending ? "Sending…" : "Send"}
    </PillButton>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-8 text-left">
      <label htmlFor={id} className="block">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-4">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [state, action] = useActionState(sendInquiry, INITIAL);
  const stampRef = useRef<HTMLInputElement>(null);

  // Stamped after mount so SSR markup and hydration agree. Re-stamped after
  // each response because React resets the form (and this field) afterwards.
  useEffect(() => {
    if (stampRef.current) stampRef.current.value = String(Date.now());
  }, [state]);

  if (state.status === "success") {
    return (
      <p role="status" className="mt-8 text-center">
        Thank you. Your message has been sent, and I will reply soon.
      </p>
    );
  }

  const errors = state.errors ?? {};
  const v = state.values;
  const ariaFor = (f: ContactField) => ({
    "aria-invalid": errors[f] ? (true as const) : undefined,
    "aria-describedby": errors[f] ? `contact-${f}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="mt-8 flex w-full flex-col">
      <Field id="contact-name" label="Name" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={LIMITS.name}
          defaultValue={v?.name}
          className={FIELD}
          {...ariaFor("name")}
        />
      </Field>
      <Field id="contact-email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={LIMITS.email}
          defaultValue={v?.email}
          className={FIELD}
          {...ariaFor("email")}
        />
      </Field>
      <Field id="contact-type" label="Inquiry type" error={errors.type}>
        <select
          id="contact-type"
          name="type"
          required
          defaultValue={v?.type ?? ""}
          className={`${FIELD} cursor-pointer`}
          {...ariaFor("type")}
        >
          <option value="" disabled>
            Select
          </option>
          {INQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={LIMITS.message}
          defaultValue={v?.message}
          className={`${FIELD} resize-y`}
          {...ariaFor("message")}
        />
      </Field>

      {/* Honeypot: off-screen, unfocusable, hidden from assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={stampRef} type="hidden" name="rendered_at" defaultValue="" />

      <p aria-live="polite" className="mt-8 min-h-[19px] text-center">
        {state.status === "error" ? state.message : ""}
      </p>
      <SubmitButton />
    </form>
  );
}
