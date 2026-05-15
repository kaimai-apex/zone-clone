import { spaces } from "@/lib/content";
import { Code2, Feather, Palette, Sparkles, User, type LucideIcon } from "lucide-react";

const map: Record<string, LucideIcon> = {
  Sparkles,
  Code2,
  Feather,
  Palette,
  User,
};

export function MissionControlMockup() {
  return (
    <div className="mt-auto w-full space-y-6 pb-1 pt-4">
      <div className="flex flex-wrap justify-center gap-4 lg:flex-nowrap lg:justify-between">
        {spaces.map((s) => {
          const G = map[s.glyph];
          return (
            <div
              key={s.id}
              className="relative aspect-[16/10] w-full min-w-[140px] max-w-[220px] flex-1 overflow-hidden rounded-[14px] border border-[var(--border-hi)] lg:w-[200px]"
              style={{
                background: `radial-gradient(circle at 28% 22%, var(${s.color}), transparent 55%), linear-gradient(155deg, #121215, #0b0b0d)`,
              }}
            >
              <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay bg-[url('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27120%27 height=%27120%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%27.9%27 numOctaves=%273%27/%3E%3C/filter%3E%3Crect width=%27120%27 height=%27120%27 filter=%27url(%23n)%27 opacity=%27.5%27/%3E%3C/svg%3E')]" />
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md">
                <G className="size-3.5" strokeWidth={2} style={{ color: `var(${s.color})` }} />
                <span style={{ color: `var(${s.color})` }}>{s.name}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 text-caption text-[var(--text-dimmer)]">
        <span className="rounded-md border border-white/10 bg-[var(--bg-elev-2)] px-2 py-1 text-mono-key text-[11px] text-white/70">
          CTRL
        </span>
        <span className="text-white/25">+</span>
        <span className="rounded-md border border-white/10 bg-[var(--bg-elev-2)] px-2 py-1 text-mono-key text-[11px] text-white/70">
          ↑
        </span>
        <span className="mx-2 text-white/25">·</span>
        <span>THREE-FINGER SWIPE UP</span>
      </div>
    </div>
  );
}
