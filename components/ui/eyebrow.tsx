import { cn } from "@/lib/cn";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-caption uppercase tracking-[0.08em] text-[var(--text-dimmer)]",
        className,
      )}
    >
      {children}
    </p>
  );
}
