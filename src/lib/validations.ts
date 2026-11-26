import type { EnquiryPayload } from "@/types";

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

export const MAX_FILE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_EXT = ["pdf", "dwg", "dxf", "step", "stp", "igs", "iges", "png", "jpg", "jpeg", "doc", "docx", "xls", "xlsx", "zip"];

export function validateEnquiry(d: Partial<EnquiryPayload>): FieldErrors {
  const e: FieldErrors = {};
  if (!d.name || d.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = "Enter a valid email address.";
  const digits = (d.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) e.phone = "Enter a valid phone number (10–15 digits).";
  if (!d.message || d.message.trim().length < 10) e.message = "Please describe your requirement (min. 10 characters).";
  if ((d.message ?? "").length > 4000) e.message = "Message is too long (max 4000 characters).";
  return e;
}

export function validateFile(file: File | null): string | null {
  if (!file || file.size === 0) return null;
  if (file.size > MAX_FILE_BYTES) return "File must be under 5 MB.";
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  return ALLOWED_EXT.includes(ext) ? null : "Unsupported file type.";
}
