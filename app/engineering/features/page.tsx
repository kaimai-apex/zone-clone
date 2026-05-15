import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Features — Zone Engineering",
  description: "Implementation notes for naming, switcher, Shortcuts, time tracking, Mission Control overlay, wallpaper, and menu bar.",
};

export default function FeaturesEngineeringPage() {
  return (
    <SubpageLayout
      title="Features"
      description="Each capability below maps to §03 in the repository spec: behavior, implementation hooks, and edge cases."
      back={{ href: "/engineering", label: "Engineering" }}
    >
      <h2>1. Name your Spaces</h2>
      <p>
        SwiftData <code className="text-white/60">Space</code> model keyed by stable{" "}
        <code className="text-white/60">systemUUID</code>. Upsert rows whenever SpaceManager refreshes.
        Settings → Spaces: inline name, color picker (hex + presets), curated SF Symbol grid (~40).
        Orphan rows when a Space disappears stay in the DB until the user runs &quot;Remove unused Space
        identities&quot;.
      </p>

      <h2>2. Instant switching (⌘0)</h2>
      <p>
        Global hotkey via <code className="text-white/60">HotKey</code> package.{" "}
        <code className="text-white/60">NSPanel</code> floating HUD with SwiftUI grid; keyboard (
        <code className="text-white/60">1–9</code>, arrows + Return, Esc) and click paths. Switching uses{" "}
        <code className="text-white/60">CGEvent</code> to synthesize <code className="text-white/60">Ctrl+N</code>{" "}
        matching the user&apos;s Mission Control shortcuts — detect disabled shortcuts via{" "}
        <code className="text-white/60">defaults read com.apple.symbolichotkeys</code> and show onboarding
        copy. More than nine Spaces: fall back to repeated Ctrl+arrow navigation from the focused tile.
      </p>

      <h2>3. Focus per Space</h2>
      <p>
        <code className="text-white/60">ShortcutsRunner</code> shells out to{" "}
        <code className="text-white/60">/usr/bin/shortcuts run &lt;name&gt;</code>. On Space transition,
        optionally run the previous Space&apos;s Shortcut with <code className="text-white/60">--input exit</code>{" "}
        and the new one with <code className="text-white/60">--input enter</code> so one Shortcut can branch.
        Populate pickers from <code className="text-white/60">shortcuts list</code>; handle rename/delete as
        broken shortcuts in Settings.
      </p>

      <h2>4. Time tracking</h2>
      <p>
        SwiftData <code className="text-white/60">Session</code> rows with open/close timestamps on Space
        changes, quit, and sleep. Heal crashed sessions by closing nil <code className="text-white/60">end</code>{" "}
        at <code className="text-white/60">start + 1s</code>. Optional idle detection via{" "}
        <code className="text-white/60">CGEventSourceSecondsSinceLastEventType</code> polled every 30s.
        Settings → Time uses Swift Charts bar marks; local-only data with a clear-all control.
      </p>

      <h2>5. Mission Control overlay</h2>
      <p>
        Hardest feature: Mission Control runs in Dock. Detect activation with AX observers on Dock (
        created/destroyed notifications), read thumbnail <code className="text-white/60">AXPosition</code> /{" "}
        <code className="text-white/60">AXSize</code>, then draw a borderless{" "}
        <code className="text-white/60">NSPanel</code> per screen at shielding level with pill labels. Fade
        in after MC animation (~200ms). Multi-display: one overlay per <code className="text-white/60">NSScreen</code>.
        Stage Manager: skip. Provide a Settings kill-switch.
      </p>

      <h2>6. Per-Space wallpaper</h2>
      <p>
        Store security-scoped bookmarks on the Space model even though sandbox is off (forward-compat). On
        entry, resolve bookmark, start access, call{" "}
        <code className="text-white/60">NSWorkspace.setDesktopImageURL</code> for each screen, then stop
        access.
      </p>

      <h2>7. Menu bar glyph</h2>
      <p>
        Tinted SF Symbol reflecting active Space color with a 250ms cross-fade unless reduced motion is
        requested. Popover shows today&apos;s time in Space plus quick actions (Switcher, Settings, Quit).
      </p>

      <h2>Recommended build order</h2>
      <ol>
        <li>SpaceManager + debug overlay</li>
        <li>SpaceStore + Settings → Spaces</li>
        <li>Menu bar glyph</li>
        <li>TimeTracker + Time tab</li>
        <li>⌘0 switcher</li>
        <li>Wallpaper swap</li>
        <li>Shortcuts runner + Focus tab</li>
        <li>Mission Control overlay</li>
        <li>License + trial</li>
      </ol>
    </SubpageLayout>
  );
}
