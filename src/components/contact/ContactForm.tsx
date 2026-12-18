"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting" || status === "success") return;

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" type="text" autoComplete="name" required minLength={2} />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Contact number</label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="+91 98765 43210" />
        </div>
      </div>
      <div className="form-field">
        <label htmlFor="category">Loan category <span>(optional)</span></label>
        <select id="category" name="category" defaultValue="">
          <option value="">Select a category</option>
          <option>Personal Loan</option>
          <option>Home Loan</option>
          <option>Business Loan</option>
          <option>Loan Against Property</option>
          <option>Vehicle Loan</option>
          <option>Education Loan</option>
          <option>Other Requirement</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="description">Requirement <span>(optional)</span></label>
        <textarea id="description" name="description" rows={5} maxLength={1500} />
      </div>
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "success" && (
        <p className="form-message success" role="status">
          Thank you for contacting Money Plus Associates. Your enquiry has been received.
        </p>
      )}
      {status === "error" && (
        <p className="form-message error" role="alert">
          We couldn&apos;t submit your enquiry right now. Please try again or contact us directly.
        </p>
      )}

      <button className="button button-primary" type="submit" disabled={status === "submitting" || status === "success"}>
        {status === "submitting" ? "Sending..." : status === "success" ? "Enquiry sent" : "Send Enquiry"}
      </button>
      <p className="privacy-line" id="privacy">
        By submitting this form, you agree that Money Plus Associates may use the information provided to respond to your enquiry.
      </p>
    </form>
  );
}
