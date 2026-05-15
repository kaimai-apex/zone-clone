import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Architecture — Zone Engineering",
  description: "Menu-bar-only lifecycle, @Observable managers, AppState, and data flow.",
};

export default function ArchitecturePage() {
  return (
    <SubpageLayout
      title="Architecture"
      description="Zone is a menu-bar-only macOS app: no Dock icon, no main window on launch. Settings opens on demand. All managers are @Observable and live on AppState."
      back={{ href: "/engineering", label: "Engineering" }}
    >
      <div className="doc-callout">
        <strong>Platform.</strong> macOS 14+ (Sonoma), Apple Silicon. SwiftUI for Settings and switcher
        grid; AppKit for status item, borderless panels, Mission Control overlay, Carbon hotkeys, and AX
        observers. Combine is optional (e.g. debounced AX in MissionControlObserver); Observation replaces
        most app-state Combine.
      </div>

      <h2>App lifecycle</h2>
      <p>
        Root scene uses <code className="text-white/60">MenuBarExtra</code> with{" "}
        <code className="text-white/60">.menuBarExtraStyle(.window)</code> for a popover-style surface (not
        a traditional menu). <code className="text-white/60">Settings {"{}"}</code> hosts{" "}
        <code className="text-white/60">SettingsScene</code>. Set{" "}
        <code className="text-white/60">LSUIElement = true</code> in Info.plist so there is no Dock icon.
      </p>
      <pre className="doc-code">{`@main
struct ZoneApp: App {
    @State private var appState = AppState()
    var body: some Scene {
        MenuBarExtra { MenuBarView().environment(appState) } label: {
            StatusGlyph(color: appState.currentSpace?.color ?? .white)
        }
        .menuBarExtraStyle(.window)
        Settings { SettingsScene().environment(appState) }
    }
}`}</pre>

      <h2>Core managers</h2>
      <p>
        Each manager is a <code className="text-white/60">let</code> on{" "}
        <code className="text-white/60">AppState</code> and injected via the SwiftUI environment.
      </p>
      <table>
        <thead>
          <tr>
            <th>Manager</th>
            <th>Role</th>
            <th>Lifetime</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>SpaceManager</td>
            <td>SkyLight bridge; active Space + ordered list</td>
            <td>App</td>
          </tr>
          <tr>
            <td>SpaceStore</td>
            <td>SwiftData: UUID → name, color, glyph, shortcuts, wallpaper bookmark</td>
            <td>App</td>
          </tr>
          <tr>
            <td>TimeTracker</td>
            <td>Listens to Space changes; writes sessions</td>
            <td>App</td>
          </tr>
          <tr>
            <td>WallpaperManager</td>
            <td>Swaps desktop image per Space</td>
            <td>App</td>
          </tr>
          <tr>
            <td>ShortcutsRunner</td>
            <td>Runs mapped Shortcuts on Space enter/exit</td>
            <td>App</td>
          </tr>
          <tr>
            <td>HotkeyManager</td>
            <td>Registers ⌘0; publishes events</td>
            <td>App</td>
          </tr>
          <tr>
            <td>SwitcherController</td>
            <td>Owns switcher NSPanel; listens to hotkeys</td>
            <td>App</td>
          </tr>
          <tr>
            <td>MissionControlOverlay</td>
            <td>Labeler window; listens to AX events</td>
            <td>App</td>
          </tr>
          <tr>
            <td>LicenseManager</td>
            <td>Trial + license; gates writes when trial expired</td>
            <td>App</td>
          </tr>
        </tbody>
      </table>

      <h2>Data flow</h2>
      <div className="doc-ascii">{`        ┌───────────────────────┐
        │  macOS (SkyLight)     │
        │  Space changes, UUIDs │
        └────────┬──────────────┘
                 │ private CGS API
                 ▼
        ┌───────────────────────┐
        │     SpaceManager      │
        └────────┬──────────────┘
       ┌─────────┼─────────┬──────────────┐
       ▼         ▼         ▼              ▼
   TimeTracker  Wallpaper Shortcuts   UI overlays
                 │
                 ▼
            ┌───────────┐
            │ SpaceStore│  SwiftData
            └───────────┘`}</div>

      <h2>Concurrency</h2>
      <ul>
        <li>Mutations to SpaceManager state: <strong>@MainActor</strong>.</li>
        <li>SkyLight calls are synchronous and fast — call on the main thread.</li>
        <li>TimeTracker can use a background actor for SwiftData writes.</li>
      </ul>

      <h2>Permissions (first launch)</h2>
      <ol>
        <li>
          <strong>Accessibility</strong> — Mission Control labeling + reliable hotkeys. Onboarding sheet
          with <code className="text-white/60">AXIsProcessTrustedWithOptions</code>; poll every 1s until
          granted. If denied, hide affected UI and show a &quot;Grant Accessibility&quot; CTA — do not
          pretend the feature works.
        </li>
        <li>
          <strong>Notifications</strong> — optional trial reminders.
        </li>
        <li>
          <strong>Shortcuts</strong> — implicit when <code className="text-white/60">shortcuts run</code>{" "}
          is first invoked.
        </li>
      </ol>
    </SubpageLayout>
  );
}
