import type { Metadata } from "next";
import Link from "next/link";
import { SubpageLayout } from "@/components/subpage-layout";
import { ButtonLink } from "@/components/ui/button";
import { meta } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing — Zone",
  description: "Trial and one-time license pricing for Zone.",
};

export default function PricingPage() {
  return (
    <SubpageLayout
      title="Pricing"
      description={`${meta.trial}. Then ${meta.price}. No subscription — a single license unlocks the full app on your Mac.`}
      back={{ href: "/", label: "Home" }}
    >
      <div className="doc-callout">
        <strong>Note.</strong> This page is informational for the template. Wire your real checkout (Lemon
        Squeezy, Paddle, Gumroad, etc.) and activation endpoint per{" "}
        <Link href="/engineering/persistence">Persistence & licensing</Link>.
      </div>

      <h2>What you get</h2>
      <ul>
        <li>Named Spaces with colors and glyphs</li>
        <li>Global quick switcher (⌘0)</li>
        <li>Shortcuts-driven Focus per Space</li>
        <li>Local-only time tracking</li>
        <li>Mission Control labels (when enabled)</li>
        <li>Per-Space wallpapers</li>
      </ul>

      <div className="mt-10">
        <ButtonLink href="/#download" size="lg">
          Download for macOS →
        </ButtonLink>
      </div>
    </SubpageLayout>
  );
}
