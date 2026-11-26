"use client";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { validateEnquiry, validateFile, type FieldErrors } from "@/lib/validations";
import type { EnquiryPayload } from "@/types";

const INDUSTRIES = ["Automobile", "Defence", "Industrial Automation", "Medical", "Other"];
const SERVICES = ["CNC / VMC Machining", "Milling & Drilling", "Wire Cut EDM", "Cylindrical & Centerless Grinding", "Welding Technology", "Process Engineering", "Automation & Material Handling", "Product Development", "Marking Solutions", "Other"];

const field = "mt-2 w-full border border-navy/20 bg-white px-4 py-3 text-base text-navy outline-none transition-colors focus:border-ember";

export function EnquiryForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(fd.entries()) as unknown as Partial<EnquiryPayload>;
    const found = validateEnquiry(data);
    const fileErr = validateFile(fd.get("attachment") as File | null);
    if (fileErr) found.message = found.message ?? fileErr;
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) { setStatus("done"); form.reset(); return; }
      if (json.errors) setErrors(json.errors);
      setServerMsg(json.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="py-10 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-[#1fa855]" aria-hidden />
        <h3 className="mt-5 font-display text-2xl font-bold text-navy">Enquiry received</h3>
        <p className="mt-2 text-charcoal/80">Thank you. Our team will get back to you shortly.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-ember underline">Send another enquiry</button>
      </div>
    );
  }

  const err = (k: keyof EnquiryPayload) => errors[k] ? <p id={`${k}-err`} role="alert" className="mt-1 text-sm text-red-600">{errors[k]}</p> : null;
  const aria = (k: keyof EnquiryPayload) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div><label htmlFor="name" className="text-sm font-semibold text-navy">Full Name *</label><input id="name" name="name" autoComplete="name" required className={field} {...aria("name")} />{err("name")}</div>
      <div><label htmlFor="company" className="text-sm font-semibold text-navy">Company Name</label><input id="company" name="company" autoComplete="organization" className={field} /></div>
      <div><label htmlFor="email" className="text-sm font-semibold text-navy">Email Address *</label><input id="email" name="email" type="email" autoComplete="email" required className={field} {...aria("email")} />{err("email")}</div>
      <div><label htmlFor="phone" className="text-sm font-semibold text-navy">Phone Number *</label><input id="phone" name="phone" type="tel" autoComplete="tel" required className={field} {...aria("phone")} />{err("phone")}</div>
      <div><label htmlFor="industry" className="text-sm font-semibold text-navy">Industry</label><select id="industry" name="industry" defaultValue="" className={field}><option value="">Select industry</option>{INDUSTRIES.map((i) => <option key={i}>{i}</option>)}</select></div>
      <div><label htmlFor="service" className="text-sm font-semibold text-navy">Service Required</label><select id="service" name="service" defaultValue="" className={field}><option value="">Select service</option>{SERVICES.map((i) => <option key={i}>{i}</option>)}</select></div>
      <div className="sm:col-span-2"><label htmlFor="message" className="text-sm font-semibold text-navy">Project Details / Message *</label><textarea id="message" name="message" rows={5} required maxLength={4000} className={field} {...aria("message")} />{err("message")}</div>
      <div className="sm:col-span-2"><label htmlFor="attachment" className="text-sm font-semibold text-navy">Attach drawing / specification (optional)</label><input id="attachment" name="attachment" type="file" accept=".pdf,.dwg,.dxf,.step,.stp,.igs,.iges,.png,.jpg,.jpeg,.doc,.docx,.xls,.xlsx,.zip" className="mt-2 block w-full text-sm file:mr-4 file:border-0 file:bg-navy file:px-4 file:py-3 file:font-semibold file:text-white" /><p className="mt-1 text-xs text-charcoal/60">Max 5 MB. PDF, DWG, DXF, STEP, IGES, images, Office files, ZIP.</p></div>
      {/* Honeypot — hidden from people, filled by bots */}
      <div aria-hidden className="absolute -left-[9999px]"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {status === "error" && <p role="alert" className="border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-700 sm:col-span-2">{serverMsg}</p>}
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-13 items-center justify-center gap-2 bg-ember px-8 py-4 font-semibold text-white transition-colors hover:bg-ember-dark disabled:opacity-60 sm:col-span-2">
        {status === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</> : "Submit Enquiry"}
      </button>
    </form>
  );
}
