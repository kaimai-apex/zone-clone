# 01 — Architecture

## App lifecycle

Zone is a **menu-bar-only** app. No Dock icon, no main window opens on launch. Settings is opened on demand from the menu bar.

```swift
// ZoneApp.swift
@main
struct ZoneApp: App {
    @State private var appState = AppState()

    var body: some Scene {
        MenuBarExtra {
            MenuBarView()
                .environment(appState)
        } label: {
            StatusGlyph(color: appState.currentSpace?.color ?? .white)
        }
        .menuBarExtraStyle(.window)   // popover-style, not menu

        Settings {
            SettingsScene()
                .environment(appState)
        }
    }
}
```

Set in `Info.plist`:
```xml
<key>LSUIElement</key>
<true/>
<key>NSAccessibilityUsageDescription</key>
<string>Zone needs Accessibility to label Mission Control thumbnails and to detect Space changes reliably.</string>
```

## Core managers

All managers are `@Observable` (Swift 5.9+ Observation framework) and live as `let` properties on `AppState`. `AppState` is injected into the SwiftUI environment.

| Manager | Responsibility | Lifetime |
|---|---|---|
| `SpaceManager` | Talks to SkyLight bridge. Observes active-Space changes. Exposes ordered list of Spaces. | App lifetime |
| `SpaceStore` | SwiftData container. Maps Space UUIDs → user-defined metadata (name, color, glyph). | App lifetime |
| `TimeTracker` | Subscribes to `SpaceManager` changes. Writes sessions to SwiftData. | App lifetime |
| `WallpaperManager` | Subscribes to `SpaceManager` changes. Calls `NSWorkspace.setDesktopImageURL` per Space. | App lifetime |
| `ShortcutsRunner` | On Space change, runs the user-mapped Shortcut (if any). | App lifetime |
| `HotkeyManager` | Registers ⌘0 globally. Owns nothing else — just publishes events. | App lifetime |
| `SwitcherController` | Owns the floating switcher NSPanel. Listens to `HotkeyManager`. | App lifetime |
| `MissionControlOverlay` | Owns the labeler window. Listens to AX events. | App lifetime |
| `LicenseManager` | Validates license / trial state. Gates writes during expired trial. | App lifetime |

## AppState

```swift
@Observable
final class AppState {
    let spaces: SpaceManager
    let store: SpaceStore
    let timeTracker: TimeTracker
    let wallpaper: WallpaperManager
    let shortcuts: ShortcutsRunner
    let hotkeys: HotkeyManager
    let switcher: SwitcherController
    let missionControl: MissionControlOverlay
    let license: LicenseManager

    var currentSpace: Space? {
        guard let id = spaces.activeSpaceID else { return nil }
        return store.space(forSystemID: id)
    }

    init() {
        let store = SpaceStore()
        let spaces = SpaceManager()
        self.store = store
        self.spaces = spaces
        self.timeTracker = TimeTracker(spaces: spaces, store: store)
        self.wallpaper = WallpaperManager(spaces: spaces, store: store)
        self.shortcuts = ShortcutsRunner(spaces: spaces, store: store)
        self.hotkeys = HotkeyManager()
        self.switcher = SwitcherController(spaces: spaces, store: store, hotkeys: hotkeys)
        self.missionControl = MissionControlOverlay(spaces: spaces, store: store)
        self.license = LicenseManager()
    }
}
```

## Data flow (textual diagram)

```
        ┌───────────────────────┐
        │  macOS (SkyLight)     │
        │  Space changes,       │
        │  Space list, UUIDs    │
        └────────┬──────────────┘
                 │ private CGS API
                 ▼
        ┌───────────────────────┐
        │     SpaceManager      │  ← single source of truth for "what Space am I on"
        │  - activeSpaceID      │
        │  - allSpaceIDs        │
        │  - publisher          │
        └────────┬──────────────┘
                 │ change events (Observation)
       ┌─────────┼─────────┬──────────────┬──────────────┐
       ▼         ▼         ▼              ▼              ▼
   TimeTracker  Wallpaper  Shortcuts   MenuBarView   Switcher/MC
   (logs)      (swaps)    (runs)      (re-tints)    (overlay)
                 │
                 │ reads metadata
                 ▼
            ┌───────────┐
            │ SpaceStore │  ← SwiftData: Space + Session models
            └───────────┘
```

## Key design decisions

### Why `@Observable` not `ObservableObject`?
Swift 5.9 Observation has automatic dependency tracking and is the recommended pattern for new SwiftUI code on macOS 14+. SwiftData also uses it.

### Why mix SwiftUI and AppKit?
- SwiftUI is great for the settings window and the switcher's grid.
- AppKit is needed for: `NSStatusItem`, transparent borderless panels, screen-spanning overlays, window-level manipulation, Carbon hotkeys, accessibility observers.
- Wrap AppKit pieces in `NSViewRepresentable` / `NSWindowController` and bridge through `@Observable` state.

### Why no Combine?
Observation makes most Combine usage redundant for app state. The one place Combine is still useful is in `MissionControlObserver` for debouncing AX events.

### Concurrency
- All SpaceManager state mutations happen on `@MainActor`.
- SkyLight calls are synchronous and fast — call on main thread.
- TimeTracker uses a background actor for SwiftData writes.

## Permissions flow

On first launch, in this order:

1. **Accessibility** — required for Mission Control labeling and reliable hotkey behavior. Show an onboarding sheet that:
   - Explains why
   - Calls `AXIsProcessTrustedWithOptions([kAXTrustedCheckOptionPrompt: true])`
   - Polls every 1s until granted, then dismisses
2. **Notifications** — optional, for trial-ending reminders.
3. **Shortcuts permission** — implicit; the first time `ShortcutsRunner` runs `shortcuts` CLI, the user grants per-Shortcut access via Shortcuts.app permission dialog.

Never write code that proceeds without Accessibility — instead, hide the affected features in the UI and show a "Grant Accessibility" CTA.
