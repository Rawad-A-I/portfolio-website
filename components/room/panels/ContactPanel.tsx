"use client";

import { CONTACT } from "@/lib/content/contact";
import { cn } from "@/lib/utils";
import { Loader2, Mail, Send } from "lucide-react";
import { type FormEvent, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";
type FieldErrors = Record<string, string>;

export function ContactPanel() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormState("submitting");
    setFieldErrors({});
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const body = (await response.json()) as {
        ok: boolean;
        data?: { message?: string };
        error?: { message?: string; details?: Record<string, string> };
      };

      if (!response.ok || !body.ok) {
        setFormState("error");
        setMessage(body.error?.message ?? "Something went wrong. Please try again.");
        if (body.error?.details) {
          setFieldErrors(body.error.details);
        }
        return;
      }

      setFormState("success");
      setMessage(body.data?.message ?? "Message sent — I'll get back to you soon.");
      form.reset();
    } catch {
      setFormState("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-ink-muted">{CONTACT.message}</p>

      <div className="flex flex-wrap gap-3">
        <ContactLink href={CONTACT.github} label="GitHub" />
        <ContactLink href={`mailto:${CONTACT.email}`} icon={Mail} label={CONTACT.email} />
        <ContactLink href={CONTACT.linkedin} label="LinkedIn" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field id="contact-name" label="Name" error={fieldErrors.name}>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            disabled={formState === "submitting"}
            className="input-focus w-full rounded-lg border border-[#e5ded3] bg-white px-3 py-2.5 text-sm text-ink"
          />
        </Field>

        <Field id="contact-email" label="Email" error={fieldErrors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            disabled={formState === "submitting"}
            className="input-focus w-full rounded-lg border border-[#e5ded3] bg-white px-3 py-2.5 text-sm text-ink"
          />
        </Field>

        <Field id="contact-message" label="Message" error={fieldErrors.message}>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            minLength={10}
            maxLength={5000}
            disabled={formState === "submitting"}
            className="input-focus w-full resize-y rounded-lg border border-[#e5ded3] bg-white px-3 py-2.5 text-sm text-ink"
          />
        </Field>

        {message ? (
          <p
            role="status"
            className={cn(
              "text-sm",
              formState === "success" ? "text-clay" : "text-red-700",
            )}
          >
            {message}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={formState === "submitting"}
          className="cta-glow inline-flex h-10 items-center gap-2 rounded-xl bg-clay px-5 font-sans text-sm font-semibold text-cream disabled:cursor-not-allowed disabled:opacity-70"
        >
          {formState === "submitting" ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              <Send size={16} />
              Send Message
            </>
          )}
        </button>
      </form>
    </div>
  );
}

function ContactLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon?: typeof Mail;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-parchment-light px-3 py-2 text-sm font-medium text-ink transition hover:border-gold/50 hover:bg-cream"
    >
      {Icon ? <Icon size={16} className="text-clay" /> : null}
      {label}
    </a>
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
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-sans text-[13px] font-medium text-ink-muted"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-xs text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
