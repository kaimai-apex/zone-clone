import { Apple } from "lucide-react";

export function MenuBarMockup() {
  return (
    <div className="mt-auto flex w-full flex-col items-center pb-2 pt-4 text-center">
      <div className="mb-6 max-w-[520px]">
        <div className="text-display-md">The Zone</div>
        <p className="text-body mt-2">
          You can&apos;t be productive. You can only be in the zone.
        </p>
      </div>
      <div className="flex h-8 w-full items-center justify-between rounded-t-xl border border-b-0 border-white/10 bg-black/55 px-3 text-[11px] text-white/70 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <Apple className="size-3 text-white/60" strokeWidth={1.5} aria-hidden />
          <span className="font-semibold text-white/85">Safari</span>
          <span className="hidden text-white/50 sm:inline">File</span>
        </div>
        <div className="flex items-center gap-2 tabular-nums">
          <span className="zone-dot-shift inline-block size-2 rounded-full shadow-[0_0_12px_rgba(139,92,246,0.55)]" />
          <span className="text-white/80">2:24</span>
        </div>
      </div>
    </div>
  );
}
