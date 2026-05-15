# 03 — Features

Each feature below lists: **behavior**, **implementation**, **edge cases**, **APIs used**.

---

## 1. Name your Spaces

### Behavior
Every Space the user has gets an identity row in Settings → Spaces. They pick a name, color, and SF Symbol glyph. Identity is keyed by the Space's stable UUID (see `02-spaces-engine.md`).

### Implementation
- `SpaceStore` is a SwiftData container with a `Space` model:
  ```swift
  @Model final class Space {
      @Attribute(.unique) var systemUUID: String
      var name: String
      var colorHex: String       // user-picked
      var glyphName: String      // SF Symbol name, e.g. "sparkles"
      var focusShortcutName: String?
      var wallpaperBookmark: Data?
      init(systemUUID: String, name: String = "Untitled",
           colorHex: String = "#8b5cf6", glyphName: String = "circle.fill") {
          self.systemUUID = systemUUID
          self.name = name; self.colorHex = colorHex; self.glyphName = glyphName
      }
  }
  ```
- On `SpaceManager.refresh()`, for each `SpaceDescriptor`, upsert a `Space` row in the store (`init` if missing, leave alone if present).
- Settings UI shows one row per Space, drag-to-reorder by display position (read-only, since macOS owns the order).

### Glyph picker
Curated list of ~40 SF Symbols, grouped: work, creative, life, nature, etc. Show in a popover grid. Use `Image(systemName:)` everywhere the glyph renders.

### Color picker
Use `ColorPicker` from SwiftUI. Store as hex. Provide 8 preset swatches that match the design system's space palette (`--space-dreaming`, etc — see the landing-page spec for the exact hex values, or pick fresh ones).

### Edge cases
- User adds a new Space in Mission Control → next refresh creates a new row with defaults.
- User deletes a Space in Mission Control → the row stays in the store (orphaned, hidden from UI until the UUID reappears). Settings has a "Remove unused Space identities" button.

---

## 2. Instant switching (⌘0)

### Behavior
Press `⌘0` from anywhere → a centered, blurred panel appears with a tile per Space. User can:
- Click a tile → switch to that Space
- Type a number 1–9 → switch to Space N
- Arrow keys + Return → switch to highlighted Space
- Esc → dismiss

### Implementation

**Hotkey:**
```swift
import HotKey
let hotKey = HotKey(key: .zero, modifiers: [.command])
hotKey.keyDownHandler = { [weak self] in self?.toggleSwitcher() }
```

**Window:**
- `NSPanel`, `styleMask: [.borderless, .nonactivatingPanel]`
- `level: .floating`
- `isOpaque = false`, transparent background
- Hosts a SwiftUI `SwitcherView` via `NSHostingView`
- Sized to content, centered on the screen the cursor is on
- Material background: `NSVisualEffectView` with `.hudWindow` material
- Big rounded corners (24px) via `CAShapeLayer` mask

**Switching Spaces:**
Apple does not let us programmatically activate a Space. We post the system keyboard shortcut `Ctrl + <number>` (the default macOS "switch to Space N" shortcut) using `CGEvent`:

```swift
func switchToSpace(index: Int) {
    guard (1...9).contains(index) else { return }
    let keyCode = numberKeyCode(for: index)            // 18..26
    let src = CGEventSource(stateID: .hidSystemState)
    let down = CGEvent(keyboardEventSource: src, virtualKey: keyCode, keyDown: true)
    let up   = CGEvent(keyboardEventSource: src, virtualKey: keyCode, keyDown: false)
    down?.flags = .maskControl
    up?.flags   = .maskControl
    down?.post(tap: .cghidEventTap)
    up?.post(tap: .cghidEventTap)
}
```

**Prerequisite:** the user must have "Mission Control → Keyboard Shortcuts → Switch to Desktop N" enabled in System Settings. The onboarding flow detects this and shows a how-to if disabled (read via `defaults read com.apple.symbolichotkeys`).

### Edge cases
- More than 9 Spaces: tile-click still works (we post Ctrl+arrow N times instead).
- Fullscreen apps: filtered out of the switcher (type != 0).

---

## 3. Focus per Space

### Behavior
User maps each Space to a **macOS Shortcut** (created in Shortcuts.app). When entering the Space, Zone runs that Shortcut. The Shortcut is responsible for whatever Focus mode change the user wants (toggle Do Not Disturb, switch to Work focus, etc.).

This is what "Wired through Shortcuts" in the marketing copy means — and it sidesteps Apple's lack of a public Focus API.

### Implementation

`ShortcutsRunner`:
```swift
final class ShortcutsRunner {
    func run(shortcutName: String) {
        let task = Process()
        task.executableURL = URL(fileURLWithPath: "/usr/bin/shortcuts")
        task.arguments = ["run", shortcutName]
        try? task.run()
    }
}
```

Subscribe to `SpaceManager` active-space transitions. On change:
1. Look up old Space's `focusShortcutName` (if any) → run with a `--input "exit"` argument (optional convention).
2. Look up new Space's `focusShortcutName` → run with `--input "enter"`.

This lets one Shortcut handle both directions by branching on the input.

### Settings UI
- For each Space, a popup menu listing all the user's installed Shortcuts.
- Populate by parsing `/usr/bin/shortcuts list` output.
- "Open Shortcuts.app" button to create new ones.
- A "Test" button that runs the Shortcut immediately.

### Edge cases
- Shortcuts.app not yet onboarded by user → `shortcuts list` returns empty → show a CTA.
- Shortcut renamed/deleted → store the name; when run fails, mark as broken and surface in Settings.

---

## 4. Time tracking

### Behavior
Each Space's active time today is logged and shown as a horizontal bar chart, exactly like the screenshot. Sessions persist across launches.

### Implementation

SwiftData model:
```swift
@Model final class Session {
    var spaceUUID: String
    var start: Date
    var end: Date?
    init(spaceUUID: String, start: Date) {
        self.spaceUUID = spaceUUID; self.start = start
    }
    var duration: TimeInterval { (end ?? Date()).timeIntervalSince(start) }
}
```

`TimeTracker`:
- Subscribes to `SpaceManager.activeSpaceID` changes.
- On change: close out the previous open session (`end = Date()`), insert a new one for the new Space.
- On app quit / sleep: close out the open session.
- On app launch: detect any session with `end == nil` from a previous run, close it at its `start + 1 second` (rough — we don't know when the app crashed).

Idle detection (optional, recommended):
- Use `CGEventSourceSecondsSinceLastEventType(.combinedSessionState, ~0)` polled every 30s.
- If idle > 5 minutes, close the current session at "now − idle_seconds".
- When activity resumes, open a fresh session for whatever Space is active.

### Settings → Time tab UI
- Date picker (default: today)
- Bar chart: for each Space with > 0 minutes today:
  - Row: glyph + name (left), bar (middle, filled width = minutes/maxMinutes), duration string (right)
- Use Swift Charts (`Chart { BarMark(...) }`) — built into SwiftUI on macOS 13+.

### Privacy
All session data is local. Never leaves the device. Add a "Clear all time data" button in Settings.

---

## 5. Mission Control, but labeled — *(the hardest feature)*

### Behavior
When the user triggers Mission Control (F3, Ctrl+↑, three-finger-swipe-up), each desktop thumbnail at the top gets a Zone label pill overlaid — colored, glyphed, named.

### Why this is hard
Mission Control runs in a separate process (`Dock`) at a very high window level. We can't draw into Mission Control's window. We have to draw a borderless overlay window on top of the entire screen, positioned to align with the thumbnails.

### Implementation approach

**1. Detect Mission Control activation.**

Mission Control doesn't fire a public notification. Two viable detectors:

- **Accessibility:** observe the `Dock` process for the appearance of an AX element with role `AXGroup` and title containing "Mission Control" or "Spaces". Use `AXObserver` on the `Dock`'s `AXUIElement`.
- **Workspace heuristic:** observe `NSWorkspace.didActivateApplicationNotification` for `Dock` becoming frontmost — fragile, mention as fallback.

Prefer AX. Requires Accessibility permission.

```swift
import ApplicationServices

final class MissionControlObserver {
    private var observer: AXObserver?
    var onActivate: (() -> Void)?
    var onDeactivate: (() -> Void)?

    func start() {
        let dockPID = NSRunningApplication
            .runningApplications(withBundleIdentifier: "com.apple.dock")
            .first?.processIdentifier ?? 0
        let dockElement = AXUIElementCreateApplication(dockPID)

        var observer: AXObserver?
        AXObserverCreate(dockPID, { _, element, notification, refcon in
            // dispatch to instance via refcon
        }, &observer)
        self.observer = observer

        AXObserverAddNotification(observer!, dockElement,
            kAXCreatedNotification as CFString,
            Unmanaged.passUnretained(self).toOpaque())

        CFRunLoopAddSource(CFRunLoopGetCurrent(),
                           AXObserverGetRunLoopSource(observer!), .defaultMode)
    }
}
```

Tune the notifications: `kAXCreatedNotification`, `kAXUIElementDestroyedNotification` on the `Dock` reliably bracket Mission Control's appearance.

**2. Read the thumbnail positions.**

When MC activates, walk the `Dock` AX tree to find children with role `AXImage` or `AXButton` representing the Space thumbnails. Each has an `AXPosition` and `AXSize`. Map their order to our `orderedSpaces`.

If AX cannot read thumbnails on a given macOS version (Apple has changed this), fall back to: thumbnails are evenly distributed across the top ~12% of the screen, count = `orderedSpaces.count`, compute rects from screen frame.

**3. Draw the overlay.**

```swift
final class MissionControlOverlay: NSPanel {
    init() {
        super.init(contentRect: NSScreen.main!.frame,
                   styleMask: [.borderless, .nonactivatingPanel],
                   backing: .buffered, defer: false)
        level = NSWindow.Level(Int(CGShieldingWindowLevel())) // above Mission Control
        backgroundColor = .clear
        isOpaque = false
        ignoresMouseEvents = true
        hasShadow = false
        collectionBehavior = [.canJoinAllSpaces, .stationary, .fullScreenAuxiliary]
    }
}
```

Content is a SwiftUI view: for each thumbnail rect, render a pill (`Space.glyph` + name + Space.color) centered at the bottom edge.

**4. Animate.**

Fade in 200ms after MC opens (give Mission Control time to finish its own animation). Fade out instantly on AX destroy notification.

### Edge cases
- Multi-display: enumerate `NSScreen.screens`, create one overlay per screen, distribute Space pills across them per `displayUUID`.
- Stage Manager active: skip overlay (different UI).
- User pressed Esc mid-MC: AX destroy fires, we hide.

### Fallback / kill-switch
Add a Settings toggle "Show labels in Mission Control" (default ON). If users on a particular macOS version report breakage, they can disable while you ship a fix.

---

## 6. Per-Space wallpaper

### Behavior
User assigns an image file to each Space. On entering that Space, Zone swaps the desktop wallpaper.

### Implementation

Store the image via **security-scoped bookmark** (we'll need persistent access across launches):

```swift
let bookmark = try url.bookmarkData(options: .withSecurityScope,
                                     includingResourceValuesForKeys: nil,
                                     relativeTo: nil)
space.wallpaperBookmark = bookmark
```

On Space change:

```swift
func apply(space: Space) {
    guard let data = space.wallpaperBookmark else { return }
    var stale = false
    guard let url = try? URL(resolvingBookmarkData: data,
                              options: .withSecurityScope,
                              relativeTo: nil,
                              bookmarkDataIsStale: &stale) else { return }
    url.startAccessingSecurityScopedResource()
    defer { url.stopAccessingSecurityScopedResource() }
    for screen in NSScreen.screens {
        try? NSWorkspace.shared.setDesktopImageURL(url, for: screen, options: [:])
    }
}
```

### Edge cases
- Sandbox is off, so security-scoped bookmarks aren't strictly required — but keep them for forward-compat.
- Multi-display: apply per screen. Optionally let user pick per-(Space × screen) wallpaper.
- Stale bookmark: re-prompt for the file in Settings.

---

## 7. Stays out of the way (menu bar glyph)

### Behavior
Single status item in the menu bar. Its glyph is a filled circle (or the active Space's chosen SF Symbol) tinted to the active Space's color. Click → small popover with current Space info + buttons (Open Switcher, Settings, Quit).

### Implementation
- Use `MenuBarExtra` with `.window` style (popover-like).
- Label: a custom `View` reading `appState.currentSpace?.color`. Render an SF Symbol with `.foregroundStyle(color)`.
- Popover content: name of current Space, time spent today, quick "Switcher (⌘0)" + "Settings" + "Quit" buttons.
- No Dock icon (`LSUIElement = true`).

### Animation
When the Space changes, animate the menu bar color with a 250ms cross-fade. SwiftUI handles this with `.animation(.easeInOut(duration: 0.25), value: color)`.

---

## Implementation order recommendation

Tackle these in this exact sequence. Each builds on the previous:

1. `SpaceManager` + debug overlay → prove detection works
2. `SpaceStore` + Settings → Spaces tab → naming/coloring/glyphing
3. Menu bar glyph that tints on Space change → end-to-end visible win
4. `TimeTracker` + Time tab
5. ⌘0 Switcher
6. Wallpaper swap
7. Shortcuts runner + Focus tab
8. Mission Control overlay ← save for last
9. License + trial
