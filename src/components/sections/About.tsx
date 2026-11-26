import Image from "next/image";
import { PencilRuler, Cog, Workflow, Bot } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  { icon: PencilRuler, t: "Product Development" }, { icon: Cog, t: "Precision Manufacturing" },
  { icon: Workflow, t: "Process Engineering" }, { icon: Bot, t: "Industrial Automation" },
];

export function About() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal>
          <SectionHeading eyebrow="About Eagle Enterprises" title="Engineering Excellence Under One Roof." />
          <p className="mt-6 text-lg leading-relaxed text-charcoal/85">Eagle Enterprises is an engineering and product development services provider supporting manufacturing companies through precision machining, engineering works and advanced manufacturing solutions.</p>
          <p className="mt-4 leading-relaxed text-charcoal/75">We focus on delivering quality engineering products through skilled resources, advanced machinery and customer-oriented processes — covering design, manufacturing and inspection for the Automobile, Defence, Automation and Medical sectors.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {pillars.map(({ icon: I, t }) => (
              <li key={t} className="flex items-center gap-3 border-l-4 border-ember bg-mist px-4 py-4 font-semibold text-navy"><I className="h-5 w-5 text-ember" aria-hidden />{t}</li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden bg-navy">
            <Image src="/images/services/precision-part.jpg" alt="Precision machined component made at Eagle Enterprises" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-5 -left-3 hidden bg-ember px-6 py-4 text-white shadow-xl sm:block"><p className="font-display text-sm font-bold uppercase tracking-widest">Pune, India</p></div>
        </Reveal>
      </div>
    </section>
  );
}
