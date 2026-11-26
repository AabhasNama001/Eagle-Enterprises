import { cn } from "@/lib/utils";

/** Minimal eagle-wing mark built from three angular blades + wordmark. Swap for official artwork later. */
export function Logo({ className, dark = true }: { className?: string; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg viewBox="0 0 40 32" className="h-8 w-10" aria-hidden>
        <path d="M0 4 L18 14 L16 20 Z" fill="#F07832" />
        <path d="M0 14 L16 22 L14 28 Z" fill="#F07832" opacity=".7" />
        <path d="M40 4 L22 14 L24 20 Z" fill={dark ? "#fff" : "#101C2C"} />
        <path d="M40 14 L24 22 L26 28 Z" fill={dark ? "#fff" : "#101C2C"} opacity=".7" />
        <path d="M20 8 L23 24 L20 30 L17 24 Z" fill={dark ? "#fff" : "#101C2C"} />
      </svg>
      <span className="leading-none">
        <span className={cn("block font-display text-lg font-bold tracking-[0.18em]", dark ? "text-white" : "text-navy")}>EAGLE</span>
        <span className="block text-[10px] font-semibold tracking-[0.42em] text-ember">ENTERPRISES</span>
      </span>
    </span>
  );
}
