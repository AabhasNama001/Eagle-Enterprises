import { Bot, Car, Cog, Disc3, Drill, Flame, HeartPulse, PencilRuler, ScanLine, ShieldCheck, Workflow, Zap, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = { Bot, Car, Cog, Disc3, Drill, Flame, HeartPulse, PencilRuler, ScanLine, ShieldCheck, Workflow, Zap };

export function Icon({ name, className }: { name: string; className?: string }) {
  const C = map[name] ?? Cog;
  return <C className={className} aria-hidden />;
}
