import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { validateEnquiry, validateFile } from "@/lib/validations";
import type { EnquiryPayload } from "@/types";

export const runtime = "nodejs";

// Simple in-memory rate limit (per server instance). Use Redis/Upstash for multi-instance deployments.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const clean = (v: FormDataEntryValue | null, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });

  let form: FormData;
  try { form = await req.formData(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  // Honeypot: bots fill the hidden field. Pretend success.
  if (clean(form.get("website"))) return NextResponse.json({ ok: true });

  const data: EnquiryPayload = {
    name: clean(form.get("name")), company: clean(form.get("company")), email: clean(form.get("email")),
    phone: clean(form.get("phone"), 30), industry: clean(form.get("industry")), service: clean(form.get("service")),
    message: clean(form.get("message"), 4001),
  };
  const errors = validateEnquiry(data);
  const file = form.get("attachment");
  const upload = file instanceof File && file.size > 0 ? file : null;
  const fileError = validateFile(upload);
  if (fileError) errors.message = errors.message ?? fileError;
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors, error: fileError ?? "Please correct the highlighted fields." }, { status: 422 });

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !ENQUIRY_TO) {
    console.error("[enquiry] SMTP environment variables are not configured.");
    return NextResponse.json({ ok: false, error: "Enquiry service is not configured yet. Please call or WhatsApp us." }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST, port: Number(SMTP_PORT ?? 465), secure: (SMTP_SECURE ?? "true") === "true",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    const rows: [string, string][] = [
      ["Name", data.name], ["Company", data.company || "—"], ["Email", data.email], ["Phone", data.phone],
      ["Industry", data.industry || "—"], ["Service", data.service || "—"],
    ];
    await transporter.sendMail({
      from: ENQUIRY_FROM ?? SMTP_USER, to: ENQUIRY_TO, replyTo: data.email,
      subject: `New website enquiry — ${data.name}${data.company ? ` (${data.company})` : ""}`,
      text: [...rows.map(([k, v]) => `${k}: ${v}`), "", data.message].join("\n"),
      html: `<table cellpadding="6">${rows.map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("")}</table><p style="white-space:pre-wrap">${esc(data.message)}</p>`,
      attachments: upload ? [{ filename: upload.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await upload.arrayBuffer()) }] : [],
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[enquiry] send failed", err);
    return NextResponse.json({ ok: false, error: "Could not send your enquiry. Please try again or contact us directly." }, { status: 500 });
  }
}
