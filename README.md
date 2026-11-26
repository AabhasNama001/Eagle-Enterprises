# Eagle Enterprises — Website

Next.js (App Router) · React · TypeScript · Tailwind CSS 4 · Lucide · GSAP (light use)

## Run
```bash
npm install
cp .env.example .env.local   # fill in SMTP details
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```
Checks: `npm run typecheck`, `npm run lint`.

## Enquiry emails
The form posts to `/api/enquiry` (server-only). Set in `.env.local` (or your host's env settings):
`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO`, `ENQUIRY_FROM`.
- Gmail: use an **App Password** (Google Account > Security > 2-Step Verification > App passwords); host `smtp.gmail.com`, port `465`, secure `true`.
- Until SMTP is set, the form shows a clear "not configured" message instead of failing silently.
- Spam protection: hidden honeypot field + per-IP rate limit (5 per 10 min, in-memory; use Upstash/Redis if you run several server instances). Attachments: max 5 MB, allow-listed extensions.

## Update content
| What | Where |
|---|---|
| Phones, email, address, nav, WhatsApp message | `src/lib/constants.ts` |
| Services / machines / industries / customers / instruments | `src/data/*.ts` |
| Images | `public/images/<section>/` (replace the file, keep the name, or update the path in `src/data`) |
| Colours & fonts | `src/app/globals.css` (`@theme`) |
| Domain for SEO | `NEXT_PUBLIC_SITE_URL` |

## WhatsApp
Official click-to-chat (`wa.me`) via `src/lib/whatsapp.ts`. Default is the first number in `SITE.phones`; confirm WhatsApp is active on it. Isolated so it can later be swapped for the WhatsApp Business Cloud API.

## Notes
- Photos come from the company profile PPT (machines, EDM, marking, gauges, parts). Industry cards use icons since no industry-specific photos were supplied.
- ISO 9001 is described only as alignment of the quality system with the standard, not as a certification.
- Logo is a text + geometric wing mark (`src/components/ui/Logo.tsx`); the original red eagle from the PPT is kept at `public/logo/original-eagle.png`.
- Fonts (Manrope, Sora) are self-hosted in `src/fonts`.
