"use client";

import Link from "next/link";
import { nav } from "@/lib/content";
import { motionEase } from "@/lib/motion";
import { ButtonLink } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";

export function Nav() {
  const reduce = useReducedMotion();

  return (
    <motion.header
      initial={reduce ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: motionEase }}
      className="pointer-events-none fixed left-1/2 top-6 z-[100] -translate-x-1/2 px-4"
    >
      <nav
        className="pointer-events-auto flex w-max max-w-[calc(100vw-2rem)] items-center gap-6 rounded-full border border-[var(--border-hi)] bg-[rgba(10,10,12,0.7)] px-3.5 py-2.5 shadow-[0_8px_40px_rgba(0,0,0,0.45)] backdrop-blur-[20px]"
        aria-label="Primary"
      >
        <Link href="/" className="flex items-center gap-2.5 text-[15px] font-semibold text-white">
          <span
            className="inline-block size-[18px] rounded-md bg-gradient-to-br from-violet-500 via-fuchsia-500 to-amber-400"
            aria-hidden
          />
          Zone
        </Link>
        <div className="ml-auto flex items-center gap-6">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-caption text-[var(--text-dim)] transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: motionEase, delay: reduce ? 0 : 0.16 }}
          >
            <ButtonLink href={nav.cta.href} size="sm">
              {nav.cta.label}
            </ButtonLink>
          </motion.div>
        </div>
      </nav>
    </motion.header>
  );
}
