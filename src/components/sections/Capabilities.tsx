import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal><SectionHeading eyebrow="Engineering Capabilities" title="Nine disciplines. One accountable partner." intro="From precision machining to automation and product development — the in-house capabilities that take a drawing to a validated component." /></Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <Reveal key={s.title} delay={(i % 3) * 0.08}><ServiceCard s={s} /></Reveal>)}
        </div>
      </div>
    </section>
  );
}
