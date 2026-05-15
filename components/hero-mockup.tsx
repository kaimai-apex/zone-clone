import { heroMockup, spaces } from "@/lib/content";
import {
  Apple,
  Code2,
  Feather,
  Palette,
  Sparkles,
  User,
  type LucideIcon,
} from "lucide-react";

const glyphMap: Record<string, LucideIcon> = {
  Sparkles,
  Code2,
  Feather,
  Palette,
  User,
};

function TrafficLights() {
  return (
    <div className="flex gap-2 px-4 py-3">
      <span className="size-3 rounded-full bg-[#ff5f57]" />
      <span className="size-3 rounded-full bg-[#febc2e]" />
      <span className="size-3 rounded-full bg-[#28c840]" />
    </div>
  );
}

export function HeroMockup() {
  const { menuBar, messages } = heroMockup;

  return (
    <div className="relative mx-auto mt-20 w-full max-w-[1100px]">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-[var(--accent-purple)] opacity-[0.08] blur-3xl"
        style={{ width: 800, height: 800, left: "50%", transform: "translateX(-50%)" }}
      />
      <div className="relative overflow-hidden rounded-[20px] border border-white/[0.08] shadow-[0_40px_120px_-48px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.04]">
        <div className="relative aspect-[1100/640] w-full bg-gradient-to-br from-fuchsia-600 via-violet-700 to-indigo-900">
          {/* Menu bar */}
          <div className="absolute inset-x-0 top-0 z-20 flex h-7 items-center justify-between bg-black/55 px-3 text-[12px] text-white/80 backdrop-blur-md">
            <div className="flex min-w-0 items-center gap-3">
              <Apple className="size-3 shrink-0 text-white/75" strokeWidth={1.5} aria-hidden />
              <div className="hidden min-w-0 items-center gap-4 text-[11px] text-white/70 md:flex">
                {menuBar.apps.map((app) => (
                  <span
                    key={app}
                    className={app === "Zone" ? "font-semibold text-white/90" : undefined}
                  >
                    {app}
                  </span>
                ))}
              </div>
              <span className="truncate font-semibold text-white/90 md:hidden">{menuBar.apps[0]}</span>
            </div>
            <div className="flex items-center gap-2 pr-1">
              <span
                className="size-2 rounded-full bg-[var(--accent-purple)] shadow-[0_0_12px_var(--accent-purple)]"
                aria-hidden
              />
              <span className="tabular-nums text-white/85">{menuBar.time}</span>
            </div>
          </div>

          {/* Space label */}
          <div className="absolute left-[8%] top-[14%] z-30 flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-[var(--space-personal)] shadow-[0_0_8px_var(--space-personal)]" />
            {messages.currentSpace}
          </div>

          {/* iMessage */}
          <div className="absolute left-[6%] top-[20%] z-10 flex h-[66%] w-[min(480px,44%)] overflow-hidden rounded-2xl border border-white/10 bg-[#1e1e20] shadow-2xl">
            <div className="flex w-[38%] flex-col border-r border-white/[0.06] bg-black/25">
              <TrafficLights />
              <div className="flex flex-col gap-0.5 px-2 pb-3">
                {messages.sidebar.map((row) => (
                  <div
                    key={row.name}
                    className={`rounded-lg px-2 py-2 text-[11px] ${
                      row.active ? "bg-white/10 text-white" : "text-white/55"
                    }`}
                  >
                    <div className="font-semibold">{row.name}</div>
                    <div className="truncate text-[10px] text-white/45">{row.snippet}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-3">
                <div className="grid size-8 place-items-center rounded-full bg-gradient-to-br from-pink-400 to-orange-400 text-[11px] font-bold text-black">
                  M
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-white">
                    {messages.conversation.with}
                  </div>
                  <div className="text-[10px] text-white/45">iMessage</div>
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-2 overflow-hidden px-3 py-4">
                {messages.conversation.bubbles.map((b, i) => (
                  <div
                    key={`${b.text}-${i}`}
                    className={`max-w-[92%] rounded-2xl px-3 py-2 text-[12px] leading-snug ${
                      b.from === "me"
                        ? "ml-auto bg-[#0b84fe] text-white"
                        : "mr-auto bg-white/12 text-white/90"
                    }`}
                  >
                    {b.text}
                  </div>
                ))}
              </div>
              <div className="border-t border-white/[0.06] px-3 py-2 text-center text-[10px] text-white/35">
                iMessage
              </div>
            </div>
          </div>

          {/* Switcher */}
          <div className="absolute right-[5%] top-[22%] z-20 w-[min(200px,22%)] rounded-2xl border border-white/10 bg-black/45 p-3 shadow-2xl backdrop-blur-xl">
            <div className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-white/45">
              Quick Switcher
            </div>
            <div className="flex max-h-[58%] flex-col gap-1 overflow-hidden pr-0.5">
              {heroMockup.switcher.map((shortcut, idx) => {
                const space = spaces[idx - 1];
                const G = space ? glyphMap[space.glyph] : null;
                return (
                  <div
                    key={shortcut}
                    className="flex shrink-0 items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.04] px-2 py-1.5"
                  >
                    <div className="flex items-center gap-2 text-[10px] text-white/80">
                      {idx === 0 ? (
                        <span className="font-medium text-white/90">Switcher</span>
                      ) : G ? (
                        <G
                          className="size-3.5 text-white/80"
                          strokeWidth={2}
                          aria-hidden
                        />
                      ) : (
                        <User className="size-3.5 text-white/55" strokeWidth={2} aria-hidden />
                      )}
                    </div>
                    <span className="text-mono-key text-[10px] text-white/70">{shortcut}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
