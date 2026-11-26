"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Fades/slides children in once when scrolled into view. Skipped for prefers-reduced-motion. */
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.set(el, { opacity: 0, y: 28 });
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { gsap.to(el, { opacity: 1, y: 0, duration: 0.8, delay, ease: "power3.out" }); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}
