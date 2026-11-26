import { SectionHeading } from "@/components/ui/SectionHeading";
import { MachineCard } from "@/components/ui/MachineCard";
import { Reveal } from "@/components/ui/Reveal";
import { additionalEquipment, machinery } from "@/data/machinery";

export function Infrastructure() {
  return (
    <section id="infrastructure" className="blueprint bg-navy py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal><SectionHeading light eyebrow="Manufacturing Infrastructure" title="Nine VMCs, wire-cut EDM and laser marking." intro="Our machinery on the shop floor, with working travel (X × Y × Z, in mm) as per our company profile." /></Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {machinery.map((m) => <Reveal key={m.id}><MachineCard m={m} /></Reveal>)}
        </div>
        <h3 className="mt-16 font-display text-xl font-semibold text-white">Additional Equipment</h3>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {additionalEquipment.map((m) => <Reveal key={m.id}><MachineCard m={m} /></Reveal>)}
        </div>
        <details className="group mt-12 border border-white/15 bg-charcoal/60">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between px-5 font-semibold text-white">
            Full machinery list (specification table)<span className="text-ember transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <div className="overflow-x-auto px-5 pb-5">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead><tr className="border-b border-white/20 text-xs uppercase tracking-widest text-steel"><th className="py-3 pr-4">Machine</th><th className="pr-4">Make / Model</th><th className="pr-4">Capacity</th><th>Qty</th></tr></thead>
              <tbody className="text-white/90">
                {[...machinery, ...additionalEquipment].map((m) => (
                  <tr key={m.id} className="border-b border-white/10"><td className="py-3 pr-4 font-semibold">{m.name}</td><td className="pr-4">{m.make}</td><td className="pr-4 text-ember">{m.capacity ?? "—"}</td><td>{m.qty}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      </div>
    </section>
  );
}
