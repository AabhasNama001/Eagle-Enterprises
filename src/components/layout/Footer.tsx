import { MessageCircle, Mail, MapPin, Phone } from "lucide-react";
import { NAV, SITE } from "@/lib/constants";
import { services } from "@/data/services";
import { whatsappUrl } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 text-sm leading-relaxed text-steel">Engineering and product development services for global industrial sectors — precision components and engineering works under one roof.</p>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 bg-[#1fa855] px-5 text-sm font-semibold hover:bg-[#188a45]"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-ember">Quick Links</h3>
          <ul className="mt-5 space-y-3 text-sm text-steel">{NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-ember">Capabilities</h3>
          <ul className="mt-5 space-y-3 text-sm text-steel">{services.map((s) => <li key={s.title}><a href="#capabilities" className="hover:text-white">{s.title}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-ember">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm text-steel">
            {SITE.phones.map((p) => <li key={p.tel} className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-ember" /><a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a></li>)}
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-ember" /><a href={`mailto:${SITE.email}`} className="break-all hover:text-white">{SITE.email}</a></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" /><span>{SITE.address}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-steel">© {new Date().getFullYear()} Eagle Enterprises. All rights reserved.</div>
    </footer>
  );
}
