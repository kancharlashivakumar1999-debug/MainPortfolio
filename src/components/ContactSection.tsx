import { type FormEvent, useRef, useState } from "react";
import { profile, siteConfig } from "../data";
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  SendIcon,
} from "./Icons";

interface FormState {
  name: string;
  email: string;
  message: string;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const MIN_FILL_MS = 2500;
const COOLDOWN_MS = 30000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error" | "cooldown"
  >("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const mountedAtRef = useRef<number>(Date.now());
  const lastSubmittedRef = useRef<number>(0);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  const validate = (data: FormState): FormErrors => {
    const next: FormErrors = {};
    if (data.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_RE.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (data.message.trim().length < 12) {
      next.message = "Please enter a short message (at least 12 characters).";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot spam trap
    if (form.website.trim() !== "") {
      setStatus("success");
      setStatusMessage("Message received. Thank you!");
      return;
    }

    // Timing check
    if (Date.now() - mountedAtRef.current < MIN_FILL_MS) {
      setStatus("error");
      setStatusMessage("Please take a moment to review your message before sending.");
      return;
    }

    // Cooldown check
    const elapsed = Date.now() - lastSubmittedRef.current;
    if (lastSubmittedRef.current > 0 && elapsed < COOLDOWN_MS) {
      const wait = Math.ceil((COOLDOWN_MS - elapsed) / 1000);
      setStatus("cooldown");
      setStatusMessage(`Please wait ${wait}s before sending another message.`);
      return;
    }

    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("error");
      setStatusMessage("Please fix the highlighted fields before sending.");
      return;
    }

    const provider = siteConfig.contactForm.provider;
    if (provider === "none") {
      const subject = encodeURIComponent(
        `Portfolio inquiry from ${form.name.trim()}`
      );
      const body = encodeURIComponent(
        `${form.message.trim()}\n\n— ${form.name.trim()} (${form.email.trim()})`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      lastSubmittedRef.current = Date.now();
      setStatus("success");
      setStatusMessage("Opening your email app with the pre-filled message.");
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      let ok = false;
      if (provider === "formspree" && siteConfig.contactForm.formspreeEndpoint) {
        const res = await fetch(siteConfig.contactForm.formspreeEndpoint, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        ok = res.ok;
      } else if (
        provider === "web3forms" &&
        siteConfig.contactForm.web3formsAccessKey
      ) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            access_key: siteConfig.contactForm.web3formsAccessKey,
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }),
        });
        ok = res.ok;
      } else if (provider === "netlify") {
        const body = new URLSearchParams({
          "form-name": "contact",
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }).toString();
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
        });
        ok = res.ok;
      }

      if (!ok) throw new Error("Failed");

      lastSubmittedRef.current = Date.now();
      setForm({ name: "", email: "", message: "", website: "" });
      setErrors({});
      setStatus("success");
      setStatusMessage("Thank you — your message has been sent.");
    } catch {
      setStatus("error");
      setStatusMessage(
        "Could not send right now. Please email directly using the button above."
      );
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Circular monochrome social row (matches reference site) */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          aria-label={`Email ${profile.email}`}
          title={profile.email}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg-alt text-fg transition-all hover:-translate-y-1 hover:bg-fg hover:text-bg"
        >
          <MailIcon width={19} height={19} />
        </a>

        <button
          type="button"
          onClick={copyEmail}
          aria-label="Copy email address"
          title="Copy email address"
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg-alt text-fg transition-all hover:-translate-y-1 hover:bg-fg hover:text-bg cursor-pointer"
        >
          {copied ? <CheckIcon width={19} height={19} /> : <CopyIcon width={19} height={19} />}
        </button>

        <a
          href={`tel:${profile.phone.replace(/\s/g, "")}`}
          aria-label={`Call ${profile.phone}`}
          title={profile.phone}
          className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg-alt text-fg transition-all hover:-translate-y-1 hover:bg-fg hover:text-bg"
        >
          <PhoneIcon width={19} height={19} />
        </a>

        {profile.linkedin ? (
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg-alt text-fg transition-all hover:-translate-y-1 hover:bg-fg hover:text-bg"
          >
            <LinkedInIcon width={19} height={19} />
          </a>
        ) : (
          <span
            title={`LinkedIn: ${profile.linkedinText} (URL not listed in resume)`}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-dashed border-line bg-bg-alt px-4 text-xs text-muted"
          >
            <LinkedInIcon width={15} height={15} />
            <span>{profile.linkedinText}</span>
          </span>
        )}

        {profile.github && (
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-bg-alt text-fg transition-all hover:-translate-y-1 hover:bg-fg hover:text-bg"
          >
            <GitHubIcon width={19} height={19} />
          </a>
        )}
      </div>

      <p className="mt-4 text-center font-mono text-xs text-muted">
        {profile.email} · {profile.phone}
      </p>
      {copied && (
        <p role="status" aria-live="polite" className="mt-2 text-center text-xs text-success">
          Email copied to clipboard.
        </p>
      )}

      {/* Glassmorphic validated contact form */}
      <form
        name="contact"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="website"
        noValidate
        onSubmit={handleSubmit}
        className="shadow-premium mt-10 space-y-5 rounded-[24px] border border-line bg-bg-alt p-6 sm:p-8"
      >
        <input type="hidden" name="form-name" value="contact" />

        <div className="hidden" aria-hidden="true">
          <label htmlFor="c-website">Website</label>
          <input
            id="c-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="c-name"
              className="block font-mono text-xs uppercase tracking-wider text-muted"
            >
              Name *
            </label>
            <input
              id="c-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => {
                setForm((f) => ({ ...f, name: e.target.value }));
                if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "c-name-err" : undefined}
              placeholder="Your name"
              className={`mt-2 w-full rounded-xl border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition-colors focus:border-fg ${
                errors.name ? "border-danger" : "border-line"
              }`}
            />
            {errors.name && (
              <p id="c-name-err" role="alert" className="mt-1.5 text-xs text-danger">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="c-email"
              className="block font-mono text-xs uppercase tracking-wider text-muted"
            >
              Email *
            </label>
            <input
              id="c-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={(e) => {
                setForm((f) => ({ ...f, email: e.target.value }));
                if (errors.email) setErrors((er) => ({ ...er, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "c-email-err" : undefined}
              placeholder="you@company.com"
              className={`mt-2 w-full rounded-xl border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition-colors focus:border-fg ${
                errors.email ? "border-danger" : "border-line"
              }`}
            />
            {errors.email && (
              <p id="c-email-err" role="alert" className="mt-1.5 text-xs text-danger">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <label
              htmlFor="c-message"
              className="block font-mono text-xs uppercase tracking-wider text-muted"
            >
              Message *
            </label>
            <span className="font-mono text-[11px] text-muted">
              {form.message.length}/2000
            </span>
          </div>
          <textarea
            id="c-message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            value={form.message}
            onChange={(e) => {
              setForm((f) => ({ ...f, message: e.target.value }));
              if (errors.message) setErrors((er) => ({ ...er, message: undefined }));
            }}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "c-message-err" : undefined}
            placeholder="Tell me about the opportunity or project..."
            className={`mt-2 w-full resize-y rounded-xl border bg-bg px-4 py-3 text-sm text-fg placeholder:text-muted/70 transition-colors focus:border-fg ${
              errors.message ? "border-danger" : "border-line"
            }`}
          />
          {errors.message && (
            <p id="c-message-err" role="alert" className="mt-1.5 text-xs text-danger">
              {errors.message}
            </p>
          )}
        </div>

        {statusMessage && (
          <div
            role={status === "success" ? "status" : "alert"}
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-xs ${
              status === "success"
                ? "border-success/30 bg-success-bg text-success"
                : "border-danger/30 bg-danger-bg text-danger"
            }`}
          >
            {statusMessage}
          </div>
        )}

        <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-fg disabled:opacity-60 sm:w-auto cursor-pointer"
          >
            <SendIcon width={15} height={15} />
            {status === "submitting" ? "Sending..." : "Send Message"}
          </button>
          <p className="text-[11px] text-muted">
            Spam-protected with honeypot &amp; rate limiting.
          </p>
        </div>
      </form>
    </div>
  );
}
