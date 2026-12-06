"use client";

import { useContactForm } from "@/hooks/use-contact-form";

const field = "w-full border-b border-line bg-transparent py-3 text-lg outline-none transition-colors focus:border-accent placeholder:text-mute";

export function ContactForm() {
  const { formData, status, errors, errorMessage, handleChange, handleSubmit } = useContactForm();
  const busy = status === "loading";

  if (status === "success") {
    return <p className="font-display text-4xl" role="status">Thank you. I&apos;ll reply soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8" noValidate>
      {(["name", "email"] as const).map((n) => (
        <div key={n}>
          <label htmlFor={n} className="label">{n}</label>
          <input id={n} name={n} type={n === "email" ? "email" : "text"} required autoComplete={n} value={formData[n]} onChange={handleChange} className={field} />
          {errors[n] && <p className="mt-1 text-sm text-accent">{errors[n][0]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="label">message</label>
        <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} className={`${field} resize-none`} />
        {errors.message && <p className="mt-1 text-sm text-accent">{errors.message[0]}</p>}
      </div>
      {status === "error" && !Object.keys(errors).length && (
        <p className="text-accent" role="alert">{errorMessage || "Something went wrong. Please try again."}</p>
      )}
      <button
        type="submit"
        disabled={busy}
        className="font-display text-4xl transition-colors hover:text-accent hover:italic disabled:opacity-50 cursor-pointer"
      >
        {busy ? "Sending…" : "Send message →"}
      </button>
    </form>
  );
}
