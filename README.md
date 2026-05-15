# Zone — macOS App Build Spec

A clone of **Zone**, a macOS menu-bar app that turns virtual Spaces into named, color-coded work contexts.

> ⚠️ **This is a macOS app, not iOS.** iOS has no Spaces, no Mission Control, no menu bar, and no Dock — every core feature of Zone is Mac-only. The spec below targets macOS 14 Sonoma+ on Apple Silicon.

> ⚠️ **This is a clone of someone's shipping product.** Use as a learning project. Change the name, branding, and (ideally) some of the feature framing if you ship.

---

## Marketing site (this repository)

This repo also ships a **Next.js** landing page under `app/` and `components/` (`npm install`, then `npm run dev`). That shell includes the hero, demo, feature grid, CTA, footer, and new **Engineering** documentation routes.

- **Web summaries:** `/engineering` mirrors the root Markdown specs (`01`–`05`) for browser reading.
- **Canonical snippets:** the Markdown files at the repo root remain the source of truth for full Swift / XML excerpts.

---

## What we're building

A native macOS menu-bar app that:

1. **Names virtual desktops** (Spaces) with a color + glyph + purpose
2. **Quick switcher** — ⌘0 globally pops a named-Space picker
3. **Focus per Space** — triggers user Shortcuts on Space entry/exit
4. **Time tracking** — logs how long you spend per Space
5. **Mission Control overlay** — labels the desktop thumbnails
6. **Per-Space wallpaper** — swaps the desktop background on Space change
7. **Menu-bar glyph** that tints to the active Space's color. No Dock icon.

## ⚠️ Critical gotchas (read before coding anything)

These will trip Cursor up if you don't pre-warn it:

1. **Apple does not expose Spaces as a public API.** Detecting which Space is active, enumerating Spaces, and getting their stable IDs all require **private SkyLight framework APIs**. This is fine for direct-distribution apps (DMG, no Mac App Store) but means:
   - Cannot ship on Mac App Store
   - Apple can break these APIs in any macOS update — needs testing per OS release
   - See [`02-spaces-engine.md`](./02-spaces-engine.md) for the bridge code
2. **Mission Control labeling** requires Accessibility permission + careful window-level work. It's the hardest feature. See [`03-features.md §5`](./03-features.md).
3. **Sandboxing must be OFF.** Private APIs + global hotkeys + accessibility = no sandbox. Still notarize with hardened runtime.
4. **Global hotkey (⌘0)** uses Carbon `RegisterEventHotKey` or the `HotKey` Swift package. Cocoa has no public global-hotkey API.
5. **No Dock icon** — set `LSUIElement = true` in `Info.plist`.

## Tech stack

- **Language:** Swift 5.10+
- **UI:** SwiftUI for settings/switcher; AppKit for menu bar, windows, Mission Control overlay
- **Min target:** macOS 14.0 (Sonoma), Apple Silicon
- **Dependencies (Swift Package Manager):**
  - `HotKey` (https://github.com/soffes/HotKey) — global hotkey registration
  - `KeychainAccess` (https://github.com/kishikawakatsumi/KeychainAccess) — store license + trial start
  - `Sparkle` (https://github.com/sparkle-project/Sparkle) — auto-updates (optional but standard)
- **Persistence:** SwiftData for Space metadata + session log; UserDefaults for app prefs; Keychain for license

## Project structure

```
Zone/
├── Zone.xcodeproj
├── Zone/
│   ├── ZoneApp.swift              # @main, LSUIElement, MenuBarExtra root
│   ├── Info.plist                 # LSUIElement=true, NSAccessibilityUsageDescription
│   ├── Zone.entitlements          # Sandbox OFF, hardened runtime ON
│   │
│   ├── Core/
│   │   ├── SpaceManager.swift     # Observes + enumerates Spaces (uses Bridge)
│   │   ├── SpaceStore.swift       # SwiftData — Space metadata (name, color, glyph)
│   │   ├── TimeTracker.swift      # Logs Space session start/stop
│   │   ├── WallpaperManager.swift # Swaps desktop image on Space change
│   │   ├── ShortcutsRunner.swift  # Runs user-defined Shortcuts by name
│   │   ├── HotkeyManager.swift    # Registers ⌘0 + arrow nav
│   │   ├── LicenseManager.swift   # Trial + license validation
│   │   └── AppState.swift         # @Observable top-level state
│   │
│   ├── SpacesBridge/
│   │   ├── SkyLight.swift         # dlopen + function pointers
│   │   └── CGSTypes.swift         # CGSSpaceID, CGSConnection typedefs
│   │
│   ├── MenuBar/
│   │   ├── MenuBarView.swift      # The status item content
│   │   └── StatusGlyph.swift      # Tintable SF Symbol view
│   │
│   ├── Switcher/
│   │   ├── SwitcherWindow.swift   # NSPanel, .floating level, transparent
│   │   ├── SwitcherView.swift     # SwiftUI grid of Spaces
│   │   └── SwitcherController.swift
│   │
│   ├── MissionControl/
│   │   ├── MissionControlOverlay.swift  # NSWindow at status-bar level
│   │   ├── MissionControlObserver.swift # AX observer for MC activation
│   │   └── ThumbnailLabeler.swift       # Positions labels over MC thumbs
│   │
│   ├── Settings/
│   │   ├── SettingsScene.swift    # Settings window
│   │   ├── SpacesTab.swift        # Edit name/color/glyph per Space
│   │   ├── HotkeysTab.swift
│   │   ├── FocusTab.swift         # Map Spaces → Shortcut names
│   │   ├── TimeTab.swift          # Bar chart of today's time per Space
│   │   └── LicenseTab.swift
│   │
│   └── Resources/
│       ├── Assets.xcassets        # Glyphs, colors, app icon
│       └── DefaultWallpapers/
│
└── ZoneTests/
```

## Spec files — read in order

1. [`01-architecture.md`](./01-architecture.md) — App lifecycle, managers, data flow
2. [`02-spaces-engine.md`](./02-spaces-engine.md) — **The hard part.** Private API bridge + Space detection
3. [`03-features.md`](./03-features.md) — All 7 features, implementation by implementation
4. [`04-ui-components.md`](./04-ui-components.md) — Menu bar, switcher overlay, settings, Mission Control overlay
5. [`05-persistence-and-licensing.md`](./05-persistence-and-licensing.md) — SwiftData schema, trial, license check

## Cursor kickoff prompt

> "Read `01-architecture.md` through `05-persistence-and-licensing.md` in the repository root. Create a new macOS app target in Xcode named Zone, Swift, SwiftUI lifecycle, deployment target macOS 14, Apple Silicon. Set `LSUIElement` to true. Disable App Sandbox in the entitlements. Add the SPM dependencies in the README. Then implement in this order: (1) the `SpacesBridge` and `SpaceManager` per `02-spaces-engine.md` — get a working proof that we can detect active Space changes and log the UUID. Stop and let me run it. (2) `SpaceStore` + Settings UI per `04-ui-components.md`. (3) Menu bar + status glyph. (4) Switcher window. (5) Time tracking. (6) Wallpaper swap. (7) Shortcuts runner. (8) Mission Control overlay (hardest — leave for last). (9) License + trial. Stop after each numbered step for review."
