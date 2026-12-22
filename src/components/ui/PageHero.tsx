"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRef, type ReactNode } from "react";

interface PageHeroProps {
  eyebrow: ReactNode;
  title: string;
  description: string;
  crumb: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, crumb, children }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#08142F] px-4 pt-8 pb-10 text-white sm:px-6 sm:pt-10 sm:pb-12 lg:px-8"
    >
      <motion.div
        aria-hidden="true"
        style={reduce ? undefined : { y }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(39,78,155,0.38),transparent_60%)]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.nav
          aria-label="Breadcrumb"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase"
        >
          <Link href="/" className="transition hover:text-white">Home</Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-sky-300">{crumb}</span>
        </motion.nav>

        <div className="mt-6 flex flex-wrap items-center gap-2.5 font-mono text-xs font-semibold tracking-[0.2em] text-hycore-cyan uppercase">
          {eyebrow}
        </div>

        <div className="overflow-hidden">
          <motion.h1
            initial={reduce ? false : { y: "45%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          >
            {title}
          </motion.h1>
        </div>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          {description}
        </motion.p>
        {children && <div className="mt-8">{children}</div>}
      </div>

      <div
        aria-hidden="true"
        className="bg-hycore-gradient-wide absolute inset-x-0 bottom-0 h-[3px]"
      />
    </section>
  );
}
