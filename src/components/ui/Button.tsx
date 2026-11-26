import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = { href: string; variant?: "primary" | "outline" | "whatsapp"; external?: boolean; className?: string; children: React.ReactNode };
const styles = {
  primary: "bg-ember text-white hover:bg-ember-dark",
  outline: "border border-white/40 text-white hover:bg-white hover:text-navy",
  whatsapp: "bg-[#1fa855] text-white hover:bg-[#188a45]",
};

export function Button({ href, variant = "primary", external, className, children }: Props) {
  const cls = cn("inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-colors", styles[variant], className);
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}</a>
    : <Link href={href} className={cls}>{children}</Link>;
}
