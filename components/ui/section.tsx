import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Pad = "default" | "hero" | "cta";

const padClass: Record<Pad, string> = {
  default: "py-16 lg:py-24",
  hero: "pt-[200px] pb-16 lg:pb-24",
  cta: "pt-[160px] pb-[120px]",
};

export function Section({
  children,
  className,
  innerClassName,
  pad = "default",
  id,
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  pad?: Pad;
  id?: string;
}) {
  return (
    <section id={id} className={cn("px-6 md:px-12 lg:px-20", padClass[pad], className)}>
      <div className={cn("mx-auto max-w-[1280px]", innerClassName)}>{children}</div>
    </section>
  );
}
