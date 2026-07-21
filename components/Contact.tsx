"use client";

import { Loader2, Send } from "lucide-react";
import { type FormEvent, useState } from "react";
import { cn } from "@/lib/utils";

type FormState = "idle" | "submitting" | "success" | "error";

type FieldErrors = Record<string, string>;

export function Contact() {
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
    <section id="contact" className="scroll-mt-20 bg-parchment-light py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <p className="font-mono text-[13px] font-medium uppercase tracking-wider text-clay">
          Contact
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink lg:text-4xl">
          Send an owl — or an email.
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-10 max-w-xl rounded-2xl border border-gold/30 bg-cream p-6 shadow-sm"
          noValidate
        >
          <div className="space-y-4">
            <Field
              id="name"
              label="Name"
              error={fieldErrors.name}
              disabled={formState === "submitting"}
            >
              <input
                id="name"
                name="name"
                type="text"
                required
                maxLength={100}
                disabled={formState === "submitting"}
                className="input-focus w-full rounded-lg border border-[#e5ded3] bg-white px-3 py-2.5 text-sm text-ink"
              />
            </Field>

            <Field
              id="email"
              label="Email"
              error={fieldErrors.email}
              disabled={formState === "submitting"}
            >
              <input
                id="email"
                name="email"
                type="email"
                required
                disabled={formState === "submitting"}
                className="input-focus w-full rounded-lg border border-[#e5ded3] bg-white px-3 py-2.5 text-sm text-ink"
              />
            </Field>

            <Field
              id="message"
              label="Message"
              error={fieldErrors.message}
              disabled={formState === "submitting"}
            >
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                minLength={10}
                maxLength={5000}
                disabled={formState === "submitting"}
                className="input-focus w-full resize-y rounded-lg border border-[#e5ded3] bg-white px-3 py-2.5 text-sm text-ink"
              />
            </Field>
          </div>

          {message ? (
            <p
              role="status"
              className={cn(
                "mt-4 text-sm",
                formState === "success" ? "text-clay" : "text-red-700",
              )}
            >
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={formState === "submitting"}
            className="cta-glow mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-clay px-6 font-sans text-sm font-semibold text-cream disabled:cursor-not-allowed disabled:opacity-70"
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
    </section>
  );
}

function Field({
  id,
  label,
  error,
  disabled,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "mb-1.5 block font-sans text-[13px] font-medium text-ink-muted",
          disabled && "opacity-70",
        )}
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
