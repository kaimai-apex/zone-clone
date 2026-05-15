"use client";

import Link from "next/link";
import { HeroMockup } from "@/components/hero-mockup";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { hero } from "@/lib/content";
import { motionEase, fadeUp } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";

function HeroMeta() {
  const [a, b, c] = hero.meta.split(" · ");
  return (
    <p className="text-[13px] text-[var(--text-dimmer)]">
      <Link
        href="/#demo"
        className="underline-offset-4 transition-colors hover:text-white hover:underline"
      >
        {a}
      </Link>
      {" · "}
      {b}
      {" · "}
      {c}
    </p>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const t = { duration: 0.6, ease: motionEase };
  const d = (i: number) => (reduce ? 0 : i * 0.08);

  return (
    <Section pad="hero" className="relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[800px] -translate-x-1/2 bg-[radial-gradient(circle_at_center,var(--accent-purple)_0%,transparent_65%)] opacity-[0.08]" />

      <div className="relative mx-auto flex max-w-[880px] flex-col items-center text-center">
        <motion.h1
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={fadeUp}
          transition={{ ...t, delay: d(0) }}
          className="text-display-xl max-w-[880px]"
        >
          {hero.headline}
        </motion.h1>
        <motion.p
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={fadeUp}
          transition={{ ...t, delay: d(1) }}
          className="text-body-lg mt-6 max-w-[560px]"
        >
          {hero.subhead}
        </motion.p>
        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={fadeUp}
          transition={{ ...t, delay: d(2) }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <ButtonLink href={hero.primaryCta.href} size="lg">
            {hero.primaryCta.label}
          </ButtonLink>
          <HeroMeta />
        </motion.div>
      </div>

      <motion.div
        initial={reduce ? false : "hidden"}
        animate="show"
        variants={fadeUp}
        transition={{ ...t, delay: d(3) }}
      >
        <HeroMockup />
      </motion.div>
    </Section>
  );
}
