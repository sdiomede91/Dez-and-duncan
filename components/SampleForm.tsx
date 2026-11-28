"use client";

import { useActionState, useEffect, useRef } from "react";
import { requestSamples, type SampleFormState } from "@/app/actions";

const initial: SampleFormState = { status: "idle" };

type FieldProps = {
  id: "name" | "business" | "email" | "link" | "sells";
  label: string;
  hint?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  required?: boolean;
  multiline?: boolean;
  state: SampleFormState;
};

function Field({ id, label, hint, type = "text", autoComplete, placeholder, required, multiline, state }: FieldProps) {
  const error = state.fieldErrors?.[id];
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name: id,
    required,
    placeholder,
    autoComplete,
    defaultValue: state.values?.[id] ?? "",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className:
      "w-full border border-line bg-paper px-4 py-3.5 text-[1.0625rem] text-choc placeholder:text-cocoa/55 transition-colors focus:border-choc focus:outline-none focus-visible:outline-2 focus-visible:outline-leash aria-[invalid=true]:border-[#9b2c1f]",
  };
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 font-semibold">
        {label}
        {!required && <span className="label font-normal text-cocoa">Optional</span>}
      </label>
      {multiline ? <textarea rows={4} {...common} /> : <input type={type} {...common} />}
      {hint && (
        <span id={`${id}-hint`} className="text-sm text-cocoa">
          {hint}
        </span>
      )}
      {error && (
        <span id={`${id}-error`} className="text-sm font-medium text-[#9b2c1f]">
          {error}
        </span>
      )}
    </div>
  );
}

export default function SampleForm() {
  const [state, action, pending] = useActionState(requestSamples, initial);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col gap-4 border border-line bg-paper p-8 focus:outline-none md:p-10"
      >
        <span className="label text-leash">Request received</span>
        <p className="font-display text-[2rem] leading-tight">
          Thanks{state.message ? `, ${state.message}` : ""}. We&rsquo;re on it.
        </p>
        <p className="max-w-[46ch] text-lg leading-relaxed text-cocoa">
          We&rsquo;ll take a look at your business and email you about your samples soon. Keep an eye on your inbox,
          and your spam folder, just in case.
        </p>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-6 border border-line bg-paper p-6 md:p-10">
      {state.status === "error" && state.message && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="border-l-2 border-[#9b2c1f] pl-4 text-[#9b2c1f] focus:outline-none">
          {state.message}
        </div>
      )}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" autoComplete="name" required state={state} />
        <Field id="business" label="Business name" autoComplete="organization" required state={state} />
      </div>
      <Field id="email" label="Email" type="email" autoComplete="email" required state={state} />
      <Field
        id="link"
        label="Website or Instagram"
        placeholder="yourshop.com or @yourshop"
        autoComplete="url"
        state={state}
      />
      <Field
        id="sells"
        label="What do you sell?"
        placeholder="For example: fresh bagels, custom cakes, and catering for small parties."
        required
        multiline
        state={state}
      />
      {/* Honeypot for bots. Hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_site">Leave this empty</label>
        <input id="company_site" name="company_site" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col items-start gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex items-center gap-3 bg-leash px-6 py-4 text-[1.0625rem] font-semibold text-paper transition-colors duration-200 hover:bg-leash-dark disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? "Sending…" : "Get Free Sample Images"}
          {!pending && (
            <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          )}
        </button>
        <span className="text-sm text-cocoa">We only use your info to reply to you.</span>
      </div>
    </form>
  );
}
