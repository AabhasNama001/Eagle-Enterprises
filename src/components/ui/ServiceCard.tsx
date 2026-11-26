import Image from "next/image";
import { Icon } from "./Icon";
import type { Service } from "@/types";

export function ServiceCard({ s }: { s: Service }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden border border-navy/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-ember hover:shadow-xl">
      <div className="relative h-44 overflow-hidden bg-navy">
        {s.image
          ? <Image src={s.image} alt={`${s.title} at Eagle Enterprises`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105" />
          : <div className="blueprint flex h-full items-center justify-center"><Icon name={s.icon} className="h-14 w-14 text-ember" /></div>}
        <span className="absolute bottom-0 left-0 flex h-11 w-11 items-center justify-center bg-ember text-white"><Icon name={s.icon} className="h-5 w-5" /></span>
      </div>
      <div className="flex-1 p-6">
        <h3 className="font-display text-lg font-semibold text-navy">{s.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{s.description}</p>
      </div>
    </article>
  );
}
