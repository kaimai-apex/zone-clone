import { cn } from "@/lib/cn";
import type { Accent } from "@/lib/content";

const accentToVar: Record<Accent, string> = {
  purple: "var(--accent-purple)",
  orange: "var(--accent-orange)",
  green: "var(--accent-green)",
  pink: "var(--accent-pink)",
  teal: "var(--accent-teal)",
  blue: "var(--accent-blue)",
  amber: "var(--accent-amber)",
};

export function IconTile({
  accent,
  className,
  children,
}: {
  accent: Accent;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn("icon-tile relative text-white", className)}
      style={
        {
          ["--accent-color" as string]: accentToVar[accent],
          background: accentToVar[accent],
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
