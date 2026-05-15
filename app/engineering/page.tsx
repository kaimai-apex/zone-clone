import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Engineering — Zone",
  description:
    "Architecture, Spaces engine, features, native UI, and persistence for the Zone macOS menu-bar app.",
};

const topics = [
  {
    href: "/engineering/architecture",
    title: "01 — Architecture",
    blurb: "App lifecycle, @Observable managers, AppState, data flow, permissions.",
  },
  {
    href: "/engineering/spaces-engine",
    title: "02 — Spaces engine",
    blurb: "SkyLight bridge, SpaceManager, hardening, and what Apple will not let you do.",
  },
  {
    href: "/engineering/features",
    title: "03 — Features",
    blurb: "All seven product behaviors: naming, switcher, Shortcuts, time, Mission Control overlay, wallpaper, menu bar.",
  },
  {
    href: "/engineering/ui",
    title: "04 — UI components",
    blurb: "Menu bar popover, switcher overlay, Settings tabs, onboarding, accessibility.",
  },
  {
    href: "/engineering/persistence",
    title: "05 — Persistence & licensing",
    blurb: "SwiftData schema, UserDefaults, trial in Keychain, activation, Sparkle, legal pages.",
  },
] as const;

export default function EngineeringIndexPage() {
  return (
    <SubpageLayout
      title="Engineering"
      description="Deep-dive documentation for the native macOS app. These pages mirror the Markdown specs in the repository root (01–05). The canonical source for copy-paste code samples is still those files."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {topics.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group card relative flex flex-col rounded-[20px] border border-[var(--border)] bg-[var(--bg-elev)] p-6 transition-colors hover:border-[var(--border-hi)]"
          >
            <h2 className="text-[17px] font-semibold text-white group-hover:underline">
              {t.title}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-dim)]">{t.blurb}</p>
            <span className="mt-4 text-caption text-[var(--text-dimmer)]">Read →</span>
          </Link>
        ))}
      </div>

      <p className="mt-12 text-caption text-[var(--text-dimmer)]">
        For the full Swift snippets and entitlements XML, use the Markdown specs in the repository root
        alongside <code className="text-white/50">README.md</code>. This section is a structured summary
        for browsers and for linking from the landing page.
      </p>
    </SubpageLayout>
  );
}
