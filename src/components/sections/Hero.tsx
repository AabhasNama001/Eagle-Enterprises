import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappUrl } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-navy">
      <Image src="/images/hero/hero.jpg" alt="VMC machine at the Eagle Enterprises shop floor in Pune" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/40" aria-hidden />
      <div className="blueprint absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-32 lg:px-8">
        <p className="rise inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-ember"><span className="h-px w-10 bg-ember" />Precision Engineering &amp; Manufacturing</p>
        <h1 className="rise rise-1 mt-6 max-w-4xl font-display text-4xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">Engineering Precision. <span className="text-ember">Building Possibilities.</span></h1>
        <p className="rise rise-2 mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">Delivering precision engineering, advanced machining and product development solutions for the evolving needs of global industrial sectors.</p>
        <div className="rise rise-3 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#contact">Request a Quote</Button>
          <Button href="#capabilities" variant="outline">Explore Our Capabilities</Button>
          <Button href={whatsappUrl()} variant="whatsapp" external><MessageCircle className="h-4 w-4" /> WhatsApp Us</Button>
        </div>
        <dl className="rise rise-4 mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-white/20 pt-6">
          {[["9", "VMC machines"], ["12", "Machines in-house"], ["4", "Industries served"]].map(([n, l]) => (
            <div key={l}><dt className="font-display text-3xl font-bold text-white sm:text-4xl">{n}</dt><dd className="mt-1 text-xs text-steel sm:text-sm">{l}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
