"use client";

import { useActionState, useEffect, useRef, useState } from "react";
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
const SUCCESS_VISIBLE_MS = 10_000;

// 16px on mobile stops iOS Safari zooming on focus; inherits the site's body
// size from `sm` up. Underline only, light at rest, slightly darker on focus.
const FIELD =
  "field-underline block w-full min-w-0 rounded-none border-0 border-b border-fg/15 bg-transparent px-0 py-[6px] text-left " +
  "text-[16px] sm:text-[length:inherit] placeholder:text-fg/40 transition-colors duration-150 " +
  "focus:outline-none focus-visible:outline-none focus:border-fg/50 aria-[invalid=true]:border-fg/50";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <PillButton as="button" type="submit" disabled={pending} className="shrink-0">
      {pending ? "Sending…" : "Send"}
    </PillButton>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-4 text-fg/50">
      {error}
    </p>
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

  const formRef = useRef<HTMLFormElement>(null);
  // The success note shows under the Send button and goes away after 10s.
  // Keyed on the state object, so a second send starts a fresh 10s.
  const [dismissed, setDismissed] = useState<ContactState | null>(null);
  const showSuccess = state.status === "success" && dismissed !== state;
  useEffect(() => {
    if (state.status !== "success") return;
    // React already resets the form after the action; this also clears a
    // chip or text restored from an earlier error state.
    formRef.current?.reset();
    const t = window.setTimeout(() => setDismissed(state), SUCCESS_VISIBLE_MS);
    return () => window.clearTimeout(t);
  }, [state]);

  const errors = state.errors ?? {};
  const v = state.values;
  const ariaFor = (f: ContactField) => ({
    "aria-invalid": errors[f] ? (true as const) : undefined,
    "aria-describedby": errors[f] ? `contact-${f}-error` : undefined,
  });

  return (
    <form ref={formRef} action={action} noValidate className="mt-16 flex w-full flex-col gap-24 text-left">
      <div>
        <div className="flex flex-wrap items-baseline gap-x-4">
          <label htmlFor="contact-name">Hi, I&rsquo;m</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={LIMITS.name}
            defaultValue={v?.name}
            placeholder="your name"
            className={`${FIELD} min-w-[180px] flex-1`}
            {...ariaFor("name")}
          />
        </div>
        <FieldError id="contact-name-error" error={errors.name} />
      </div>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="mb-8 p-0">I&rsquo;m looking for help with:</legend>
        <div
          role="radiogroup"
          aria-invalid={errors.type ? true : undefined}
          aria-describedby={errors.type ? "contact-type-error" : undefined}
          className="flex flex-wrap gap-4"
        >
          {INQUIRY_TYPES.map((t) => (
            <label
              key={t}
              className="inline-flex h-[31px] cursor-pointer items-center rounded-pill px-8 py-[6px] transition-colors duration-150 ease-out hover:bg-surface-hover has-[:checked]:bg-surface has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-fg/50"
            >
              <input
                type="radio"
                name="type"
                value={t}
                required
                defaultChecked={v?.type === t}
                className="sr-only"
              />
              {t}
            </label>
          ))}
        </div>
        <FieldError id="contact-type-error" error={errors.type} />
      </fieldset>

      <div>
        <div className="flex flex-wrap items-baseline gap-x-4">
          <label htmlFor="contact-email">Feel free to reach me at:</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            defaultValue={v?.email}
            placeholder="your email address"
            className={`${FIELD} min-w-[180px] flex-1`}
            {...ariaFor("email")}
          />
        </div>
        <FieldError id="contact-email-error" error={errors.email} />
        <p className="mt-8">and let&rsquo;s talk.</p>
      </div>

      <div>
        <label htmlFor="contact-message" className="block">
          I&rsquo;d like to share more about my project:
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          maxLength={LIMITS.message}
          defaultValue={v?.message}
          placeholder="tell me about your project"
          className={`${FIELD} mt-4 resize-none`}
          {...ariaFor("message")}
        />
        <FieldError id="contact-message-error" error={errors.message} />
      </div>

      {/* Honeypot: off-screen, unfocusable, hidden from assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <input ref={stampRef} type="hidden" name="rendered_at" defaultValue="" />

      <div className="flex items-center justify-between gap-16">
        <p aria-live="polite" className="text-fg/50">
          {state.status === "error" ? state.message : ""}
        </p>
        <SubmitButton />
      </div>
      <p role="status" className="-mt-16 min-h-[1lh] text-right">
        {showSuccess ? "Thank you. Your message has been sent, and I will reply soon." : ""}
      </p>
    </form>
  );
}
