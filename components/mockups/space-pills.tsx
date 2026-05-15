import { spaces } from "@/lib/content";
import { cn } from "@/lib/cn";
import { Code2, Feather, Palette, Sparkles, User, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  Sparkles,
  Code2,
  Feather,
  Palette,
  User,
};

export function SpacePillsMockup() {
  return (
    <div className="pointer-events-none relative mt-auto h-[140px] w-full overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 top-6 bg-gradient-to-t from-[var(--bg-elev)] via-[var(--bg-elev)]/80 to-transparent" />
      <div className="absolute bottom-0 left-0 flex flex-wrap gap-2 pb-1">
        {spaces.map((s) => {
          const G = map[s.glyph];
          return (
            <div
              key={s.id}
              className={cn(
                "flex items-center gap-1.5 rounded-full border border-white/[0.08] px-3 py-1.5 text-[12px] font-medium backdrop-blur-sm",
              )}
              style={{
                borderColor: `color-mix(in srgb, var(${s.color}) 30%, transparent)`,
                background: "rgba(255,255,255,0.04)",
                color: `var(${s.color})`,
              }}
            >
              <G className="size-3.5 shrink-0" strokeWidth={2} aria-hidden />
              {s.name}
            </div>
          );
        })}
      </div>
    </div>
  );
}
