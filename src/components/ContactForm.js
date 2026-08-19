"use client";

import { useId, useRef, useState } from "react";
import { site } from "@/data/config";
import { ArrowRight, CheckIcon, MailIcon } from "./Icons";

const PROJECT_TYPES = [
  "SaaS application",
  "Custom web application",
  "Business website",
  "UI engineering / Figma to code",
  "Existing project — fixes & improvements",
  "Full-time role",
  "Something else",
];

const EMPTY = { name: "", email: "", projectType: "", message: "", company: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Mirrors the server-side rules so mistakes are caught before a round trip. */
function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (!values.projectType) errors.projectType = "Please choose a project type.";
  if (values.message.trim().length < 10)
    errors.message = "Please add a little more detail (10+ characters).";
  return errors;
}

/**
 * Contact form with real submit states.
 *
 * It never reports success it hasn't been told about: if the server has no
 * mail provider configured, or delivery fails, the user is told plainly and
 * offered a prefilled mailto so the message still reaches its destination.
 */
export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [formError, setFormError] = useState("");
  const [showFallback, setShowFallback] = useState(false);
  const uid = useId();
  const firstErrorRef = useRef(null);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setFieldErrors((errs) => (errs[key] ? { ...errs, [key]: undefined } : errs));
  };

  const mailtoHref = () => {
    const subject = `Project enquiry${values.projectType ? ` — ${values.projectType}` : ""}`;
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Project type: ${values.projectType}`,
      "",
      values.message,
    ].join("\n");
    return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validate(values);
    if (Object.keys(clientErrors).length) {
      setStatus("error");
      setShowFallback(false);
      setFieldErrors(clientErrors);
      setFormError("Please check the highlighted fields.");
      requestAnimationFrame(() => firstErrorRef.current?.focus());
      return;
    }

    setStatus("submitting");
    setFormError("");
    setShowFallback(false);
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setStatus("success");
        setValues(EMPTY);
        return;
      }

      setStatus("error");
      setFormError(data.error || "Something went wrong. Please try again.");
      if (data.fields) {
        setFieldErrors(data.fields);
        // Move focus to the first field the server rejected.
        requestAnimationFrame(() => firstErrorRef.current?.focus());
      }
      // A configuration or provider problem isn't the visitor's fault —
      // give them a way through that doesn't depend on this form.
      if (data.code === "not_configured" || data.code === "provider_error") {
        setShowFallback(true);
      }
    } catch {
      setStatus("error");
      setFormError("Couldn't reach the server. Please check your connection.");
      setShowFallback(true);
    }
  }

  if (status === "success") {
    return (
      <div className="card p-6 sm:p-8" role="status">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckIcon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
          Message sent.
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-neutral-400">
          Thanks for reaching out — I&apos;ll reply to your email address as soon as I can,
          usually within a day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-outline mt-6 text-sm"
        >
          Send another message
        </button>
      </div>
    );
  }

  const busy = status === "submitting";
  let errorIndex = 0;

  const fieldProps = (key) => {
    const hasError = Boolean(fieldErrors[key]);
    const isFirstError = hasError && errorIndex++ === 0;
    return {
      id: `${uid}-${key}`,
      name: key,
      value: values[key],
      onChange: set(key),
      disabled: busy,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? `${uid}-${key}-error` : undefined,
      ref: isFirstError ? firstErrorRef : undefined,
      className: `w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-[15px] text-white placeholder:text-neutral-600 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 disabled:opacity-60 ${
        hasError ? "border-red-500/60" : "border-ink-700 focus:border-accent/50"
      }`,
    };
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card relative p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor={`${uid}-name`} error={fieldErrors.name} errorId={`${uid}-name-error`}>
          <input type="text" autoComplete="name" placeholder="Your name" {...fieldProps("name")} />
        </Field>

        <Field label="Email" htmlFor={`${uid}-email`} error={fieldErrors.email} errorId={`${uid}-email-error`}>
          <input type="email" autoComplete="email" placeholder="you@company.com" {...fieldProps("email")} />
        </Field>
      </div>

      <div className="mt-5">
        <Field
          label="Project type"
          htmlFor={`${uid}-projectType`}
          error={fieldErrors.projectType}
          errorId={`${uid}-projectType-error`}
        >
          <select {...fieldProps("projectType")}>
            <option value="">Select one…</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field
          label="Message"
          htmlFor={`${uid}-message`}
          error={fieldErrors.message}
          errorId={`${uid}-message-error`}
        >
          <textarea
            rows={5}
            placeholder="What are you building, and what do you need help with?"
            {...fieldProps("message")}
          />
        </Field>
      </div>

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0">
        <label htmlFor={`${uid}-company`}>Company (leave blank)</label>
        <input
          id={`${uid}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={set("company")}
        />
      </div>

      {/* Status region — announced to screen readers on change. */}
      <div aria-live="polite" className="empty:hidden">
        {status === "error" && formError && (
          <div className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4">
            <p className="text-sm text-red-300">{formError}</p>
            {showFallback && (
              <p className="mt-3 text-sm text-neutral-300">
                You can{" "}
                <a href={mailtoHref()} className="font-medium text-accent underline underline-offset-4">
                  send it directly by email instead
                </a>{" "}
                — everything you typed is carried over.
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={busy} className="btn-primary nudge w-full sm:w-auto">
          {busy ? (
            <>
              <span
                aria-hidden="true"
                className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
              Sending…
            </>
          ) : (
            <>
              Send Message <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <a href={site.socials.email} className="btn-ghost w-full sm:w-auto">
          <MailIcon className="h-4 w-4" aria-hidden="true" /> Or email me directly
        </a>
      </div>
    </form>
  );
}

function Field({ label, htmlFor, error, errorId, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-neutral-300">
        {label}
      </label>
      {children}
      {error && (
        <p id={errorId} className="mt-1.5 text-[13px] text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
