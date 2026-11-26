import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/constants";
import { whatsappUrl } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contact" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-5 lg:gap-16 lg:px-8">
        <div className="lg:col-span-2">
          <SectionHeading eyebrow="Contact & Enquiry" title="Let's Build Something Precise Together." intro="Have an engineering requirement or a product development project? Connect with our team to discuss your manufacturing needs." />
          <ul className="mt-10 space-y-5 text-charcoal">
            {SITE.phones.map((p) => <li key={p.tel} className="flex gap-4"><Phone className="h-5 w-5 shrink-0 text-ember" aria-hidden /><a href={`tel:${p.tel}`} className="font-semibold hover:text-ember">{p.display}</a></li>)}
            <li className="flex gap-4"><Mail className="h-5 w-5 shrink-0 text-ember" aria-hidden /><a href={`mailto:${SITE.email}`} className="break-all font-semibold hover:text-ember">{SITE.email}</a></li>
            <li className="flex gap-4"><MapPin className="h-5 w-5 shrink-0 text-ember" aria-hidden /><span>{SITE.address}</span></li>
          </ul>
          <Button href={whatsappUrl()} variant="whatsapp" external className="mt-8 w-full sm:w-auto"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</Button>
        </div>
        <div className="bg-white p-6 shadow-sm sm:p-10 lg:col-span-3"><EnquiryForm /></div>
      </div>
    </section>
  );
}
