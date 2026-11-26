"use client";
import { NAV } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MobileMenu({ open, active, onNavigate }: { open: boolean; active: string; onNavigate: () => void }) {
  return (
    <div className={cn("fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto bg-navy px-5 pb-10 pt-4 transition-all duration-300 xl:hidden", open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}>
      <ul className="divide-y divide-white/10">
        {NAV.map((n) => (
          <li key={n.href}>
            <a href={n.href} onClick={onNavigate} className={cn("flex min-h-14 items-center font-display text-xl", active === n.href ? "text-ember" : "text-white")}>{n.label}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" onClick={onNavigate} className="mt-8 flex min-h-14 items-center justify-center bg-ember font-semibold text-white">Request a Quote</a>
    </div>
  );
}
