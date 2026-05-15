# 02 — Spaces Engine

**This is the technically hardest part of the app. Read carefully.**

## The problem

Apple's public APIs let you observe *that* the active Space changed:

```swift
NSWorkspace.shared.notificationCenter.addObserver(
    forName: NSWorkspace.activeSpaceDidChangeNotification,
    object: nil, queue: .main
) { _ in /* Space changed — but to which one? */ }
```

But there is **no public API** that tells you:
- Which Space you're on now (its ID)
- How many Spaces exist
- Their order
- Their stable identifiers across sessions

To get any of those, you must call into the private **SkyLight framework** (`/System/Library/PrivateFrameworks/SkyLight.framework`).

## The bridge

We `dlopen` SkyLight at runtime and look up the symbols. Three are enough:

| Function | Returns |
|---|---|
| `CGSMainConnectionID()` | A `CGSConnection` handle for the current process |
| `CGSGetActiveSpace(conn)` | The current Space's `uint64_t` ID |
| `CGSCopyManagedDisplaySpaces(conn)` | An array describing all Spaces per display, including their UUIDs |

### `CGSTypes.swift`

```swift
import Foundation

typealias CGSConnection = UInt32
typealias CGSSpaceID = UInt64

typealias CGSMainConnectionIDProc      = @convention(c) () -> CGSConnection
typealias CGSGetActiveSpaceProc        = @convention(c) (CGSConnection) -> CGSSpaceID
typealias CGSCopyManagedDisplaySpacesProc =
    @convention(c) (CGSConnection) -> CFArray?
```

### `SkyLight.swift`

```swift
import Foundation

enum SkyLight {
    private static let handle: UnsafeMutableRawPointer? = {
        dlopen("/System/Library/PrivateFrameworks/SkyLight.framework/Versions/A/SkyLight", RTLD_NOW)
    }()

    private static func sym<T>(_ name: String, as type: T.Type) -> T? {
        guard let h = handle, let ptr = dlsym(h, name) else { return nil }
        return unsafeBitCast(ptr, to: type)
    }

    static let mainConnectionID: CGSMainConnectionIDProc? =
        sym("CGSMainConnectionID", as: CGSMainConnectionIDProc.self)

    static let getActiveSpace: CGSGetActiveSpaceProc? =
        sym("CGSGetActiveSpace", as: CGSGetActiveSpaceProc.self)

    static let copyManagedDisplaySpaces: CGSCopyManagedDisplaySpacesProc? =
        sym("CGSCopyManagedDisplaySpaces", as: CGSCopyManagedDisplaySpacesProc.self)

    static var connection: CGSConnection? {
        mainConnectionID?()
    }
}
```

## `SpaceManager`

```swift
import AppKit
import Observation

@Observable @MainActor
final class SpaceManager {
    private(set) var activeSpaceID: CGSSpaceID?
    private(set) var orderedSpaces: [SpaceDescriptor] = []

    struct SpaceDescriptor: Identifiable, Hashable {
        let id: CGSSpaceID
        let uuid: String          // stable across reboots; key into SpaceStore
        let displayUUID: String
        let index: Int            // 1-based position on its display
    }

    init() {
        refresh()
        NSWorkspace.shared.notificationCenter.addObserver(
            forName: NSWorkspace.activeSpaceDidChangeNotification,
            object: nil, queue: .main
        ) { [weak self] _ in
            self?.refresh()
        }
    }

    func refresh() {
        guard let conn = SkyLight.connection,
              let getActive = SkyLight.getActiveSpace,
              let copySpaces = SkyLight.copyManagedDisplaySpaces else { return }

        let active = getActive(conn)
        let raw = copySpaces(conn) as? [[String: Any]] ?? []

        var ordered: [SpaceDescriptor] = []
        for display in raw {
            let displayUUID = display["Display Identifier"] as? String ?? ""
            let spaces = display["Spaces"] as? [[String: Any]] ?? []
            for (i, s) in spaces.enumerated() {
                let id = (s["ManagedSpaceID"] as? UInt64) ?? 0
                let uuid = (s["uuid"] as? String) ?? ""
                ordered.append(.init(id: id, uuid: uuid,
                                     displayUUID: displayUUID, index: i + 1))
            }
        }

        self.orderedSpaces = ordered
        self.activeSpaceID = active
    }
}
```

### Notes on the keys

`CGSCopyManagedDisplaySpaces` returns an array of display dicts. Each contains a `Spaces` array. Each Space dict has at least:
- `ManagedSpaceID` (UInt64) — the integer ID matching `CGSGetActiveSpace`
- `uuid` (String) — stable across reboots; use this as the SpaceStore key
- `type` (Int) — 0 = user-created desktop, 4 = fullscreen app (you probably want to filter to `type == 0`)

If `type` is missing or you want to be conservative, log unknown payload shapes and skip rather than crash. **These keys can change between macOS versions — never force-unwrap.**

## Hardening

Wrap every SkyLight call in optionals. If SkyLight ever fails to load (e.g. macOS 16 ships with a renamed framework), the app should degrade gracefully:
- Disable Space-aware features
- Show a one-time banner: "Zone needs to be updated for this version of macOS."

Add a startup probe:

```swift
extension SkyLight {
    static var isAvailable: Bool {
        connection != nil && getActiveSpace != nil && copyManagedDisplaySpaces != nil
    }
}
```

`AppState.init` checks this and routes the UI accordingly.

## What you can NOT do (don't waste time trying)

- **Switch Spaces programmatically.** Apple removed this capability after 10.7. The switcher must move *focus* via Mission Control keyboard shortcuts (Ctrl+→/←/number), not by directly setting the active Space. See `04-ui-components.md → Switcher` for the workaround using `CGEvent` to post `Ctrl+Number` keystrokes.
- **Create or delete Spaces.** Same restriction — open Mission Control and the user does it manually.
- **Rename Spaces in the system.** Names live entirely inside our app's `SpaceStore`, keyed by Space UUID.

## Testing

Add an in-app debug panel (only visible in Debug builds) that shows:
- Current `activeSpaceID`
- Full `orderedSpaces` dump
- SkyLight availability status
- Last 50 active-Space transitions with timestamps

This will save you hours on every macOS update.

## Entitlements

`Zone.entitlements`:
```xml
<key>com.apple.security.app-sandbox</key>
<false/>
<key>com.apple.security.cs.allow-dyld-environment-variables</key>
<false/>
<key>com.apple.security.cs.allow-unsigned-executable-memory</key>
<false/>
```

Sandbox **off**. Hardened runtime **on** (set in build settings, not entitlements). This combo is allowed by notarization and is how apps like Magnet, Rectangle Pro, Bartender, and the real Zone are distributed.
