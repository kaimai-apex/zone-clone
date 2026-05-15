"use client";

import type { ReactNode } from "react";
import { IconTile } from "@/components/ui/icon-tile";
import { cn } from "@/lib/cn";
import type { Accent } from "@/lib/content";
import { fadeUp, motionEase } from "@/lib/motion";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

const accentGlow: Record<Accent, string> = {
  purple: "var(--accent-purple)",
  orange: "var(--accent-orange)",
  green: "var(--accent-green)",
  pink: "var(--accent-pink)",
  teal: "var(--accent-teal)",
  blue: "var(--accent-blue)",
  amber: "var(--accent-amber)",
};

export function FeatureCard({
  accent,
  icon: Icon,
  title,
  description,
  children,
  className,
}: {
  accent: Accent;
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      transition={{ duration: 0.55, ease: motionEase }}
      className={cn(
        "card group relative flex min-h-[360px] flex-col p-8 lg:min-h-[380px]",
        className,
      )}
    >
      <div
        className="card-glow absolute -right-28 -top-28"
        style={{ background: accentGlow[accent] }}
      />
      <div className="relative z-10 flex min-h-0 flex-1 flex-col">
        <IconTile accent={accent}>
          <Icon className="size-5" strokeWidth={2} aria-hidden />
        </IconTile>
        <h3 className="text-card-title mt-4">{title}</h3>
        <p className="text-body mt-2 max-w-[480px]">{description}</p>
        <div className="relative mt-8 flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </motion.article>
  );
}
