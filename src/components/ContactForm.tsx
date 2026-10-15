"use client";
import { useState, type FormEvent } from "react";
import type { Copy } from "@/lib/content";
export function ContactForm({ c }: { c: Copy }) {
  const [error, setError] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) { e.preventDefault(); const form = e.currentTarget; if (!form.reportValidity()) { setError(true); return; } setError(true); }
  return <form className="form-grid" onSubmit={submit} noValidate>
    <div className="field"><label htmlFor="name">{c.formName} *</label><input id="name" name="name" autoComplete="name" required/></div>
    <div className="field"><label htmlFor="company">{c.company} *</label><input id="company" name="company" autoComplete="organization" required/></div>
    <div className="field"><label htmlFor="email">{c.email} *</label><input id="email" name="email" type="email" autoComplete="email" required/></div>
    <div className="field"><label htmlFor="country">{c.country}</label><input id="country" name="country" autoComplete="country-name"/></div>
    <div className="field"><label htmlFor="language">{c.language}</label><select id="language" name="language" defaultValue=""><option value="">—</option><option>{c.languageOptions[0]}</option><option>{c.languageOptions[1]}</option><option>{c.languageOptions[2]}</option></select></div>
    <div className="field"><label htmlFor="subject">{c.subject} *</label><input id="subject" name="subject" required/></div>
    <div className="field full"><label htmlFor="message">{c.message} *</label><textarea id="message" name="message" required/></div>
    <label className="checkline"><input type="checkbox" required/><span>{c.consent} *</span></label>
    <p className="form-note" role="status">{c.formNotice}</p><p className="form-note" id="privacy">{c.privacyNotice}</p>
    {error && <p className="form-error" role="alert">{c.formError} {c.formNotice}</p>}
    <button className="button" type="submit">{c.send}<span aria-hidden="true">→</span></button>
  </form>;
}
