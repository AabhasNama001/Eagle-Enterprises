import Image from "next/image";
import type { Machine } from "@/types";

export function MachineCard({ m }: { m: Machine }) {
  return (
    <article className="group overflow-hidden bg-charcoal ring-1 ring-white/10 transition-colors hover:ring-ember">
      <div className="relative aspect-[4/3] bg-navy">
        {m.image && <Image src={m.image} alt={`${m.name} – ${m.make}`} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />}
        <span className="absolute left-0 top-0 bg-ember px-3 py-1 font-display text-sm font-bold text-white">{m.name}</span>
      </div>
      <div className="p-5">
        <h3 className="text-sm font-semibold text-white">{m.make}</h3>
        {m.capacity && (
          <dl className="mt-3 border-t border-white/10 pt-3">
            <dt className="text-[10px] font-bold uppercase tracking-widest text-steel">{m.capacity.startsWith("X") ? "Travel (mm)" : "Rating"}</dt>
            <dd className="mt-1 font-display text-base text-ember">{m.capacity}</dd>
          </dl>
        )}
      </div>
    </article>
  );
}
