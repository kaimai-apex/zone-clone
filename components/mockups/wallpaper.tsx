export function WallpaperMockup() {
  const cards = [
    { name: "Dreaming", rot: "rotate-0", z: "z-30", w: "w-[70%]", y: "translate-y-0", color: "var(--space-dreaming)" },
    {
      name: "Code",
      rot: "-rotate-[4deg]",
      z: "z-20",
      w: "w-[68%]",
      y: "translate-x-6 translate-y-4",
      color: "var(--space-code)",
    },
    {
      name: "Personal",
      rot: "rotate-[6deg]",
      z: "z-10",
      w: "w-[64%]",
      y: "translate-x-10 translate-y-9",
      color: "var(--space-personal)",
    },
  ] as const;

  return (
    <div className="relative mx-auto mt-auto flex h-[200px] w-full max-w-[420px] items-start justify-center pb-2 pt-10">
      {cards.map((c) => (
        <div
          key={c.name}
          className={`absolute left-1/2 top-2 ${c.w} ${c.rot} ${c.z} ${c.y} -translate-x-1/2 rounded-2xl border border-white/10 shadow-xl`}
          style={{
            aspectRatio: "16 / 10",
            background: `radial-gradient(circle at 30% 20%, ${c.color}, #0b0b0d 70%)`,
          }}
        >
          <div className="absolute bottom-3 left-3 rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm">
            <span style={{ color: c.color }}>{c.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
