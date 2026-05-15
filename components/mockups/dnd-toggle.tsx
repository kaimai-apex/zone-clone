import { Moon } from "lucide-react";

export function DndToggleMockup() {
  return (
    <div className="mt-auto w-full pb-1 pt-8">
      <div className="flex items-center gap-4 rounded-2xl bg-[var(--bg-elev-2)] p-4">
        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--accent-green)]/15 text-[var(--accent-green)]">
          <Moon className="size-5" strokeWidth={2} aria-hidden />
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold text-white">Do Not Disturb</div>
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-dimmer)]">
            On when in Code
          </div>
        </div>
        <div
          className="relative h-7 w-12 shrink-0 rounded-full bg-[var(--accent-green)]"
          aria-hidden
        >
          <div className="absolute right-1 top-1 size-5 rounded-full bg-white shadow-md" />
        </div>
      </div>
    </div>
  );
}
