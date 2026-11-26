"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "@/lib/constants";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach((n) => { const el = document.querySelector(n.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-300", scrolled || open ? "bg-navy shadow-lg shadow-black/20" : "bg-transparent")}>
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:h-20 lg:px-8">
        <a href="#home" aria-label="Eagle Enterprises home"><Logo /></a>
        <ul className="hidden items-center gap-7 xl:flex">
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} aria-current={active === n.href ? "true" : undefined}
                className={cn("border-b-2 py-1 text-sm font-medium transition-colors", active === n.href ? "border-ember text-white" : "border-transparent text-white/75 hover:text-white")}>{n.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#contact" className="hidden bg-ember px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ember-dark sm:inline-block">Request a Quote</a>
          <button type="button" className="flex h-11 w-11 items-center justify-center text-white xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      <MobileMenu open={open} active={active} onNavigate={() => setOpen(false)} />
    </header>
  );
}
