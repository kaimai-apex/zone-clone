import { fmtDuration, timeData } from "@/lib/content";

const widths = ["100%", "90%", "48%", "39%", "14%"] as const;

const barGradients: Record<(typeof timeData)[number]["label"], string> = {
  Code: "linear-gradient(90deg, #f97316, #fbbf24)",
  Illustration: "linear-gradient(90deg, #fbbf24, #fde047)",
  Writing: "linear-gradient(90deg, #ec4899, #d946ef)",
  Dreaming: "linear-gradient(90deg, #8b5cf6, #a78bfa)",
  Personal: "linear-gradient(90deg, #22c55e, #a3e635)",
};

export function TimeBarsMockup() {
  return (
    <div className="mt-auto flex w-full flex-col gap-3 pb-1 pt-6">
      {timeData.map((row, i) => (
        <div key={row.label} className="flex items-center gap-3">
          <div className="w-[90px] shrink-0 text-[14px] text-[var(--text-dim)]">{row.label}</div>
          <div className="relative h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-white/[0.04]">
            <div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: widths[i],
                background: barGradients[row.label],
              }}
            />
          </div>
          <div className="w-[60px] shrink-0 text-right text-mono-key text-[var(--text-dimmer)]">
            {fmtDuration(row.minutes)}
          </div>
        </div>
      ))}
    </div>
  );
}
