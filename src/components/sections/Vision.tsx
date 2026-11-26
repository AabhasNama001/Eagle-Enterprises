import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function Vision() {
  return (
    <section id="vision" className="relative overflow-hidden bg-navy py-24 lg:py-32">
      <Image src="/images/company/part-2.jpg" alt="" fill sizes="100vw" className="object-cover opacity-15" aria-hidden />
      <div className="blueprint absolute inset-0" aria-hidden />
      <Reveal className="relative mx-auto max-w-4xl px-5 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-ember">Our Vision</p>
        <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-white sm:text-5xl">We provide the highest-quality end products through dedication, innovation and integrity.</h2>
        <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-steel">We look forward to providing a one-stop solution for all engineering requirements, from conceptualization to product validation through the latest technology and continuous innovation.</p>
      </Reveal>
    </section>
  );
}
