export function ShortcutKeysMockup() {
  const keys = [
    { label: "⌘", active: true },
    { label: "0", active: true },
    { label: "→", active: false },
    { label: "↵", active: false },
  ] as const;

  return (
    <div className="mt-auto flex justify-center gap-3 pb-1 pt-6">
      {keys.map((k) => (
        <div key={k.label} className={k.active ? "key key--active" : "key"}>
          {k.label}
        </div>
      ))}
    </div>
  );
}
