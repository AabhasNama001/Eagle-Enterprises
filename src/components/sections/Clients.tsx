import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { clients } from "@/data/clients";

export function Clients() {
  return (
    <section id="customers" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal><SectionHeading eyebrow="Our Customers" title="Trusted by engineering companies." /></Reveal>
        <ul className="mt-12 grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((c) => (
            <li key={c} className="flex min-h-28 items-center gap-4 bg-white p-6 transition-colors hover:bg-mist">
              <span className="h-10 w-1 shrink-0 bg-ember" aria-hidden />
              <span className="font-display text-sm font-semibold uppercase leading-snug tracking-wide text-navy">{c}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
