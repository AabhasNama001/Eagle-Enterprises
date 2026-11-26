import Image from "next/image";
import { CheckCircle2, Ruler } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { instruments, qualityPolicy } from "@/data/quality";

export function Quality() {
  return (
    <section id="quality" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal><SectionHeading eyebrow="Quality Assurance & Inspection" title="Precision You Can Measure. Quality You Can Trust." intro="A dedicated standard room houses our inspection instruments, so every component is verified against customer requirements." /></Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <Reveal className="grid grid-cols-2 gap-4 lg:col-span-2">
            {["height-gauge", "electronic-height-gauge"].map((n, i) => (
              <div key={n} className={`relative aspect-[3/4] overflow-hidden bg-navy ${i ? "mt-8" : ""}`}>
                <Image src={`/images/quality/${n}.jpg`} alt={i ? "Electronic height gauge in the inspection room" : "Height gauge in the standard room"} fill sizes="(min-width:1024px) 20vw, 50vw" className="object-cover" />
              </div>
            ))}
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-3">
            <h3 className="font-display text-xl font-semibold text-navy">Inspection instruments</h3>
            <ul className="mt-5 grid gap-px bg-navy/10 sm:grid-cols-2">
              {instruments.map((x, i) => (
                <li key={i} className="flex items-start gap-3 bg-white p-4">
                  <Ruler className="mt-1 h-4 w-4 shrink-0 text-ember" aria-hidden />
                  <div><p className="text-sm font-semibold text-navy">{x.name}</p><p className="text-xs text-charcoal/70">{[x.make, x.range].filter(Boolean).join(" · ")}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="mt-16 bg-navy p-8 text-white lg:p-12">
          <h3 className="font-display text-2xl font-bold">Quality Policy</h3>
          <p className="mt-2 max-w-3xl text-steel">We are committed to manufacturing products that conform to customer requirements, with:</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {qualityPolicy.map((p) => <li key={p} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-ember" aria-hidden /><span>{p}</span></li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
