import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Spaces engine — Zone Engineering",
  description: "SkyLight dlopen bridge, SpaceManager, and macOS limitations for Spaces.",
};

export default function SpacesEnginePage() {
  return (
    <SubpageLayout
      title="Spaces engine"
      description="Apple’s public API only tells you that the active Space changed — not which Space, how many exist, or stable IDs. Zone uses a runtime SkyLight bridge for that."
      back={{ href: "/engineering", label: "Engineering" }}
    >
      <div className="doc-callout">
        <strong>Distribution.</strong> Sandbox must be <strong>off</strong>; hardened runtime on. This is
        the same posture as many utilities (Magnet, Rectangle Pro, Bartender). Not Mac App Store compatible.
      </div>

      <h2>Bridge</h2>
      <p>
        <code className="text-white/60">dlopen</code>{" "}
        <code className="text-white/60">/System/Library/PrivateFrameworks/SkyLight.framework/.../SkyLight</code>{" "}
        and resolve three symbols: <code className="text-white/60">CGSMainConnectionID</code>,{" "}
        <code className="text-white/60">CGSGetActiveSpace</code>,{" "}
        <code className="text-white/60">CGSCopyManagedDisplaySpaces</code>. Wrap every call in optionals.
      </p>

      <h2>SpaceManager</h2>
      <p>
        Subscribe to <code className="text-white/60">NSWorkspace.activeSpaceDidChangeNotification</code>,
        then call <code className="text-white/60">refresh()</code> to rebuild{" "}
        <code className="text-white/60">orderedSpaces: [SpaceDescriptor]</code> and{" "}
        <code className="text-white/60">activeSpaceID</code>. Each descriptor carries the numeric ID, stable
        UUID string (SpaceStore key), display UUID, and 1-based index on that display.
      </p>
      <p>
        Parse <code className="text-white/60">CGSCopyManagedDisplaySpaces</code> payloads defensively. Prefer{" "}
        <code className="text-white/60">type == 0</code> for user desktops; filter fullscreen Spaces (
        <code className="text-white/60">type == 4</code>) out of product UI. Keys can change between macOS
        versions — never force-unwrap.
      </p>

      <h2>Hardening</h2>
      <p>
        Expose <code className="text-white/60">SkyLight.isAvailable</code>. If false, disable Space-aware
        features and show a one-time banner: &quot;Zone needs to be updated for this version of
        macOS.&quot; Ship a Debug-only panel: active ID, ordered list dump, availability, last 50
        transitions.
      </p>

      <h2>What you cannot do</h2>
      <ul>
        <li>
          <strong>Programmatically switch Spaces</strong> after 10.7 — the switcher posts{" "}
          <code className="text-white/60">Ctrl+Number</code> via <code className="text-white/60">CGEvent</code>{" "}
          so the <em>system</em> shortcut performs the switch.
        </li>
        <li>
          <strong>Create/delete Spaces</strong> — user does that in Mission Control.
        </li>
        <li>
          <strong>Rename system Spaces</strong> — names live only in SpaceStore, keyed by UUID.
        </li>
      </ul>
    </SubpageLayout>
  );
}
