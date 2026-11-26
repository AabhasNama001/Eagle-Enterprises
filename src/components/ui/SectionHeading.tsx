import { cn } from "@/lib/utils";

export function SectionHeading({ eyebrow, title, intro, light, className }: { eyebrow: string; title: string; intro?: string; light?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-ember"><span className="h-px w-8 bg-ember" />{eyebrow}</p>
      <h2 className={cn("mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl", light ? "text-white" : "text-navy")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-steel" : "text-charcoal/80")}>{intro}</p>}
    </div>
  );
}
