"use client";
import { JSX, useState } from "react";
// use native button for form submit to avoid changing Button API

type FormSubmitEvent = Parameters<
  NonNullable<JSX.IntrinsicElements["form"]["onSubmit"]>
>[0];

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
  error?: string;
};

function isWeb3FormsResponse(value: unknown): value is Web3FormsResponse {
  return typeof value === "object" && value !== null;
}

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const WEB3_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  function validate() {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Name is required";
    if (!phone.trim()) e.phone = "Phone is required";
    else if (!/^\+?[0-9\s-]{7,15}$/.test(phone.trim()))
      e.phone = "Enter a valid phone number";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email.trim()))
      e.email = "Enter a valid email";
    if (!college.trim()) e.college = "College name is required";
    if (!message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: FormSubmitEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setStatus("idle");
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.form;
      return copy;
    });

    if (!WEB3_KEY) {
      setErrors((prev) => ({
        ...prev,
        form: "Missing configuration: set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in .env.local",
      }));
      setStatus("error");
      setSubmitting(false);
      return;
    }

    try {
      const payload = {
        access_key: WEB3_KEY,
        subject: "New enquiry from website",
        reply_to: email.trim(),
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        college: college.trim(),
        message: message.trim(),
      };

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const text = await res.text();
      let data: unknown = {};
      try {
        data = JSON.parse(text);
      } catch {
        data = { raw: text };
      }

      const errorData = isWeb3FormsResponse(data) ? data : {};

      if (!res.ok) {
        const msg =
          errorData.message ||
          errorData.error ||
          `Request failed (${res.status})`;
        setErrors((prev) => ({ ...prev, form: msg }));
        setStatus("error");
        return;
      }

      if (
        isWeb3FormsResponse(data) &&
        (data.success === true || res.status === 200)
      ) {
        setStatus("success");
        setName("");
        setPhone("");
        setEmail("");
        setCollege("");
        setMessage("");
        setErrors({});
        setTimeout(
          () => globalThis.dispatchEvent(new CustomEvent("closeContactModal")),
          800,
        );
      } else {
        const response = isWeb3FormsResponse(data) ? data : {};
        const msg = response.message || response.error || "Submission failed";
        setErrors((prev) => ({ ...prev, form: msg }));
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : String(err);
      setErrors((prev) => ({ ...prev, form: msg }));
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto w-full font-sans text-slate-100"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="cf-name"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-100"
          >
            Name
          </label>
          <input
            id="cf-name"
            placeholder="Your full name"
            className="mt-2 block w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={submitting}
          />
          {errors.name && (
            <p className="text-xs text-rose-400 mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-phone"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-100"
          >
            Phone
          </label>
          <input
            id="cf-phone"
            placeholder="e.g., +91 98765 43210"
            className="mt-2 block w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={submitting}
          />
          {errors.phone && (
            <p className="text-xs text-rose-400 mt-1">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label
            htmlFor="cf-email"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-100"
          >
            Email
          </label>
          <input
            id="cf-email"
            placeholder="you@example.com"
            className="mt-2 block w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={submitting}
          />
          {errors.email && (
            <p className="text-xs text-rose-400 mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="cf-college"
            className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-100"
          >
            College Name
          </label>
          <input
            id="cf-college"
            placeholder="Your college name"
            className="mt-2 block w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            disabled={submitting}
          />
          {errors.college && (
            <p className="text-xs text-rose-400 mt-1">{errors.college}</p>
          )}
        </div>
      </div>

      <div className="mb-4">
        <label
          htmlFor="cf-message"
          className="text-sm font-semibold uppercase tracking-[0.12em] text-amber-100"
        >
          Message
        </label>
        <textarea
          id="cf-message"
          placeholder="How can we help you?"
          className="mt-2 block w-full rounded-3xl border border-slate-700/90 bg-slate-950/90 px-4 py-3 text-white placeholder:text-slate-500 resize-vertical h-32 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-500/20 disabled:cursor-not-allowed disabled:opacity-60"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={submitting}
        />
        {errors.message && (
          <p className="text-xs text-rose-400 mt-1">{errors.message}</p>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-slate-950 shadow-xl shadow-amber-500/20 transition duration-300 hover:bg-amber-400 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-amber-500/30 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {submitting ? "Sending..." : "Send Enquiry"}
          </button>
          <div className="min-h-6 text-sm">
            {status === "success" && (
              <p className="text-emerald-300">
                Thanks — we&apos;ll get back to you soon.
              </p>
            )}
            {errors.form && (
              <p className="text-sm text-rose-400">{errors.form}</p>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
