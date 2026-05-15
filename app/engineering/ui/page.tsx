import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "UI components — Zone Engineering",
  description: "Menu bar, switcher overlay, Settings tabs, Mission Control pills, onboarding, accessibility.",
};

export default function UIEngineeringPage() {
  return (
    <SubpageLayout
      title="UI components"
      description="Native macOS feel: stock Settings chrome, dark refined surfaces for overlays that match the marketing site palette."
      back={{ href: "/engineering", label: "Engineering" }}
    >
      <h2>Menu bar</h2>
      <p>
        Status glyph uses the active Space color; default symbol <code className="text-white/60">circle.fill</code>{" "}
        or the Space&apos;s glyph. Left click → SwiftUI popover (~280pt) with today&apos;s time, mini bar,
        Open Switcher (⌘0), Settings (⌘,), Quit (⌘Q). Right click → compact menu with Settings and Quit.
      </p>

      <h2>Switcher overlay</h2>
      <p>
        Centered on the screen under the cursor (~520pt wide), HUD material, 24pt rounded mask, radial wash
        using the focused Space color. Grid tiles (~96pt) with gradient fills, bottom pill showing name +
        number hint, white focus ring for keyboard navigation. Keys: 1–9 immediate switch, arrows + Return,
        Esc dismiss, ⌘0 toggles closed while open.
      </p>

      <h2>Settings</h2>
      <p>
        SwiftUI <code className="text-white/60">Settings {"{}"}</code> scene with native tabs: General
        (launch at login via <code className="text-white/60">SMAppService</code>, theme for Settings only,
        quit), Spaces (read-only order, inline editors, glyph/color popovers), Hotkeys (recorder + deep link
        to System Settings), Focus (Space → Shortcut table), Time (date picker, chart, CSV export), Mission
        Control (toggle + AX status + preview), Wallpaper (per-Space file pickers), License (trial state,
        activate, buy link).
      </p>

      <h2>Mission Control pills</h2>
      <p>
        Capsule with ultra-thin material, 1pt border in Space color, white glyph + semibold name, soft drop
        shadow. Anchored below each thumbnail rect with 8pt gap.
      </p>

      <h2>Onboarding</h2>
      <p>
        First-launch 480×600 window: Welcome → Accessibility status → Hotkey confirmation → Get started,
        then a short menu-bar popover reminder that Zone lives in the status area.
      </p>

      <h2>Accessibility</h2>
      <ul>
        <li>Meaningful labels on custom views and the status item.</li>
        <li>Switcher announces focused Space index for VoiceOver.</li>
        <li>Respect <code className="text-white/60">accessibilityDisplayShouldReduceMotion</code> for
        cross-fades.</li>
      </ul>
    </SubpageLayout>
  );
}
