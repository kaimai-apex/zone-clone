# 05 — Persistence & Licensing

## SwiftData schema

Two models, one container.

```swift
import SwiftData

@Model final class Space {
    @Attribute(.unique) var systemUUID: String
    var name: String
    var colorHex: String
    var glyphName: String
    var focusShortcutName: String?
    var wallpaperBookmark: Data?
    var createdAt: Date

    init(systemUUID: String) {
        self.systemUUID = systemUUID
        self.name = "Untitled"
        self.colorHex = "#8b5cf6"
        self.glyphName = "circle.fill"
        self.createdAt = .now
    }
}

@Model final class Session {
    var spaceUUID: String         // foreign key to Space.systemUUID
    var start: Date
    var end: Date?

    init(spaceUUID: String, start: Date = .now) {
        self.spaceUUID = spaceUUID; self.start = start
    }
}
```

Container setup in `ZoneApp`:

```swift
let container = try! ModelContainer(for: Space.self, Session.self)
```

By default SwiftData stores at `~/Library/Application Support/Zone/default.store`. That's correct — non-sandboxed apps can write here freely.

## Defaults / preferences

UserDefaults for everything not Space-shaped:

| Key | Type | Default |
|---|---|---|
| `Zone.launchAtLogin` | Bool | false |
| `Zone.switcherHotkey` | Data (encoded shortcut) | ⌘0 |
| `Zone.missionControlOverlayEnabled` | Bool | true |
| `Zone.onboardingCompleted` | Bool | false |
| `Zone.idleTimeoutMinutes` | Int | 5 |

Wrap with `@AppStorage` in SwiftUI; use `UserDefaults.standard` elsewhere.

## File locations

- **SwiftData store:** `~/Library/Application Support/Zone/`
- **Logs:** `~/Library/Logs/Zone/Zone.log` — use `os.Logger` with subsystem `app.zone.app`.
- **Wallpaper references:** stored as bookmarks in the Space model, files stay where the user put them.

## Licensing

### Model
- **14-day free trial** from first launch, no signup required.
- **$9 one-time** license. No subscription. License key emailed after purchase.

### Trial start

On first launch, write the trial start date to Keychain (not UserDefaults — UserDefaults gets wiped on app reinstall, Keychain doesn't, which is the point).

```swift
import KeychainAccess
let keychain = Keychain(service: "app.zone.trial")

func trialStartDate() -> Date {
    if let str = try? keychain.get("startDate"), let interval = TimeInterval(str) {
        return Date(timeIntervalSince1970: interval)
    }
    let now = Date()
    try? keychain.set(String(now.timeIntervalSince1970), key: "startDate")
    return now
}

var trialDaysRemaining: Int {
    let elapsed = Date().timeIntervalSince(trialStartDate())
    let days = 14 - Int(elapsed / 86400)
    return max(0, days)
}

var isInTrial: Bool { trialDaysRemaining > 0 }
```

### License storage

After successful activation, store in Keychain under `service: "app.zone.license"`:
- `email`
- `key`
- `activatedAt`
- `signature` (the server-issued JWT or HMAC)

### Activation

Pick a license vendor — three good options:

- **Lemon Squeezy** — REST API, supports license activations + revocations
- **Paddle** — same, plus better tax handling
- **Gumroad** — simplest, fewer features

Activation flow:

```swift
func activate(key: String, email: String) async throws {
    var req = URLRequest(url: URL(string: "https://api.lemonsqueezy.com/v1/licenses/activate")!)
    req.httpMethod = "POST"
    req.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
    req.httpBody = "license_key=\(key)&instance_name=\(deviceName())".data(using: .utf8)
    let (data, _) = try await URLSession.shared.data(for: req)
    let resp = try JSONDecoder().decode(LSActivateResponse.self, from: data)
    guard resp.activated else { throw LicenseError.invalid }
    try keychain.set(resp.instance.id, key: "instanceID")
    try keychain.set(key, key: "key")
    try keychain.set(email, key: "email")
}
```

### Validation cadence

- On launch: check Keychain for license. If present, mark licensed.
- Once per 7 days: re-validate against the server (`/licenses/validate`).
- If validation fails because the server is unreachable: allow a 30-day offline grace period.
- If validation returns "revoked" or "deactivated": clear keychain entry, drop back to trial state (if trial unused) or expired.

### What expires when trial ends

Don't punish the user too hard — this is a productivity tool, not a game. Suggested expired-trial behavior:

- ✓ Quick switcher (⌘0) — keeps working (core function)
- ✓ Menu bar glyph + active-space tinting — keeps working
- ✗ Custom names / colors / glyphs — read-only, can't edit
- ✗ Time tracking — pauses; chart still shows historical data
- ✗ Per-Space wallpaper — pauses
- ✗ Focus per Space — pauses
- ✗ Mission Control overlay — hidden

Always-visible banner in Settings: "Trial expired. Buy license to re-enable [features]."

## Updates

Use **Sparkle** with an EdDSA-signed appcast XML hosted on your site.

`Info.plist`:
```xml
<key>SUFeedURL</key>
<string>https://yoursite.com/appcast.xml</string>
<key>SUPublicEDKey</key>
<string>YOUR_PUBLIC_KEY</string>
```

Check for updates on launch + every 24 hours. User can disable in Settings → General.

## Build / signing / notarization

1. **Developer ID Application** certificate (Apple Developer Program, $99/year).
2. Xcode → Signing & Capabilities → "Developer ID" signing.
3. Hardened Runtime: ON.
4. App Sandbox: OFF (private APIs).
5. Build → Archive → Distribute App → Direct Distribution → Upload.
6. Apple notarizes (~5 min). Download notarized build.
7. Wrap in a DMG. Use `create-dmg` (Homebrew package). Include a background image with a drag-to-Applications arrow.
8. Staple ticket: `xcrun stapler staple Zone.dmg`.
9. Host DMG on your site. Provide checksum.

## Telemetry

**Don't.** Or if you must: opt-in only, count-only events (no IDs, no IP collection beyond what your CDN logs anyway). The privacy posture of a focus app needs to be airtight or the audience will reject it.

If you want minimal install/usage counts, use a no-cookies service like Plausible on the marketing site and read the install signal from DMG download counts there — not from in-app pings.

## Legal pages your marketing site needs

Beyond the build, you'll need (these are referenced in the original site's footer):

- **Terms** — what the license grants, what it doesn't
- **Privacy** — "we collect nothing"; mention Sparkle's appcast fetch as the only network call from the app
- **Refunds** — common pattern is 14-day no-questions refund (matches the trial length)

Use a lawyer or, for solo shipping, adapt templates from `https://termly.io` or similar — verify they fit your jurisdiction.
