"use client";

import { demo } from "@/lib/content";
import { motionEase, fadeUp } from "@/lib/motion";
import { Section } from "@/components/ui/section";
import { motion, useReducedMotion } from "framer-motion";

export function DemoVideo() {
  const reduce = useReducedMotion();

  return (
    <Section
      id="demo"
      className="relative overflow-hidden scroll-mt-28"
      innerClassName="relative"
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-[480px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.12)_0%,transparent_70%)]" />

      <motion.div
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        transition={{ duration: 0.55, ease: motionEase }}
        className="relative grid gap-10 lg:grid-cols-2 lg:items-end"
      >
        <h2 className="text-display-md">{demo.heading}</h2>
        <p className="text-body max-w-[520px] lg:justify-self-end">{demo.description}</p>
      </motion.div>

      <motion.div
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        variants={fadeUp}
        transition={{ duration: 0.55, ease: motionEase, delay: reduce ? 0 : 0.06 }}
        className="relative mt-12"
      >
        <video
          className="aspect-video w-full rounded-[20px] border border-[var(--border)] bg-black object-cover shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)]"
          controls
          playsInline
          muted
          poster={demo.poster}
          preload="metadata"
        >
          <source src={demo.src} type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" src="/captions.vtt" default />
        </video>
      </motion.div>
    </Section>
  );
}
