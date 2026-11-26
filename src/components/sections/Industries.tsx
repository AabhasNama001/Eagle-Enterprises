import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/data/industries";

export function Industries() {
  return (
    <section id="industries" className="bg-mist py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal><SectionHeading eyebrow="Industries We Serve" title="Built for demanding sectors." /></Reveal>
        <div className="mt-14 grid gap-px bg-navy/15 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((i, n) => (
            <Reveal key={i.title} delay={n * 0.08} className="group bg-navy p-8 transition-colors duration-300 hover:bg-charcoal">
              <span className="font-display text-sm font-bold text-ember">0{n + 1}</span>
              <Icon name={i.icon} className="mt-8 h-12 w-12 text-white transition-colors group-hover:text-ember" />
              <h3 className="mt-6 font-display text-2xl font-semibold text-white">{i.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-steel">{i.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
