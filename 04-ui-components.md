# 04 — UI Components

Native macOS feel. Match the marketing site's dark, refined aesthetic where it makes sense (Switcher overlay, settings cards), but don't fight macOS conventions inside the Settings window — use native form rows.

## Menu Bar

### Status item glyph
- SF Symbol: `circle.fill` by default, or the current Space's glyph.
- Color: current Space's color.
- Size: standard menu bar (`NSStatusItem.length = NSVariableStatusItemLength`).
- Right-click → context menu with "Settings…", "Quit Zone".
- Left-click → popover.

### Popover content (SwiftUI, ~280pt wide)
```
┌────────────────────────────────────┐
│ [glyph] Code                       │
│        Active Space                │
│                                    │
│ Today: 4h 18m                      │
│ ▓▓▓▓▓▓▓▓▓▓░░░░░░░░░░               │
│                                    │
│ ─────────────────────              │
│  ▢  Open Switcher       ⌘0         │
│  ⚙︎  Settings…          ⌘,         │
│  ⏻  Quit Zone           ⌘Q         │
└────────────────────────────────────┘
```

Pad 16, gap 12. Title 15pt semibold, secondary text 12pt `secondaryLabelColor`. Buttons: plain SwiftUI `Button` with leading SF Symbol + trailing shortcut hint.

## Switcher Overlay

### Window
- `NSPanel` per `03-features.md §2`.
- ~520pt wide × content height.
- Center on the screen the cursor is on.
- Material: `.hudWindow`.
- Rounded 24pt mask.

### Content
SwiftUI grid: up to 5 tiles per row, square aspect, 96pt each. Tile content:

```
┌──────────────┐
│              │  ← gradient fill in space.color
│   [glyph]    │
│              │
│ ┌──────────┐ │
│ │ Code  ⌘1 │ │  ← pill label at bottom: name + number key hint
│ └──────────┘ │
└──────────────┘
```

- Highlight ring on focused tile (1.5pt border in white, glow).
- Arrow keys move focus, Return commits, Esc dismisses.
- Hovering with mouse moves focus too.

### Keyboard
- 1–9: switch immediately and dismiss.
- ←/→: move focus.
- Return: commit to focused tile.
- Esc: dismiss.
- ⌘0 again while open: dismiss.

### Backdrop
The whole window's body has a subtle radial gradient using the focused Space's color at low alpha — gives the panel ambient context.

## Settings Window

Use SwiftUI `Settings { ... }` scene which gives the standard macOS tabbed window.

Tabs (in order):

### General
- "Launch at login" toggle → use `SMAppService` (macOS 13+).
- "Show menu bar icon" (always on; placeholder for future hide option).
- "Theme": System / Light / Dark (just for Settings window appearance).
- "Quit Zone" button.

### Spaces
A list. One row per Space the user has on macOS.

```
┌──────────────────────────────────────────────────────────┐
│ ☰  [color swatch]  [glyph icon]  [Name field]    Desktop 1 │
│ ☰  [color swatch]  [glyph icon]  [Name field]    Desktop 2 │
│ ...                                                       │
└──────────────────────────────────────────────────────────┘

[+ Add Space identity]    [Remove unused identities]
```

Editing a row:
- **Name**: inline `TextField`.
- **Color swatch**: click → popover with 8 presets + custom `ColorPicker`.
- **Glyph icon**: click → grid popover of SF Symbols.
- The system-assigned Desktop number is read-only on the right.

Order matches macOS's Space order; we don't let the user reorder (macOS owns that).

### Hotkeys
- Big visible row: "Open Switcher" — keyboard recorder, default `⌘0`. Use `KeyboardShortcuts` Swift package or build a small `NSEvent.addLocalMonitorForEvents`-based recorder.
- Info note: "To switch directly with `Ctrl + Number`, enable 'Switch to Desktop N' in System Settings → Keyboard Shortcuts → Mission Control." Include a "Open System Settings" button using `x-apple.systempreferences:` URL.

### Focus
A table mapping Space → Shortcut:

| Space | Shortcut to run on enter | Test |
|---|---|---|
| Code | "Start coding focus ▾" | ▶︎ |
| Writing | "Quiet mode ▾" | ▶︎ |
| ... | none | ▶︎ |

Popups populated from `shortcuts list` output. "Open Shortcuts.app" link to create new ones.

### Time
Date picker (default Today). Bar chart per `03-features.md §4`. "Export CSV…" button.

### Mission Control
- "Show labels in Mission Control" toggle.
- "Accessibility permission: ✓ Granted / Request" status row.
- Preview thumbnail showing what the label looks like.

### Wallpaper
For each Space: a row with thumbnail of selected image and a "Choose…" button.

### License
- Trial state: "X days left of trial" or "Licensed to {email}" or "Trial expired — features disabled".
- License key input + "Activate" button.
- "Buy license" link → `https://yoursite.com/buy`.

## Mission Control Overlay UI

Per Space pill:

```
┌─────────────┐
│ ✦  Dreaming │   ← rounded 999, padding 6×12, blurred bg + 1pt border in space.color
└─────────────┘
```

- Background: `Material.ultraThin` clipped to `Capsule`.
- 1pt border in the Space's color.
- Glyph 12pt, name 12pt semibold, both in white.
- Drop shadow: `0 4 12 black.opacity(0.4)`.
- Positioned **below** each thumbnail rect, horizontally centered, 8pt gap.

## Onboarding window

First launch only. A 480×600 SwiftUI window (not the Settings scene). 4 steps:

1. **Welcome** — "Zone gives every desktop a name."
2. **Permissions** — ask for Accessibility. Status updates live.
3. **Hotkey** — confirm ⌘0 (let user change here).
4. **Get started** — "Press ⌘0 anytime. Edit Spaces in Settings." Done.

After last step, close window and surface a brief popover from the menu bar saying "Zone is running here ↑".

## Visual style

Inside our own surfaces (Switcher, Mission Control overlay, Onboarding):
- Match the landing-page aesthetic: dark backgrounds, white text, accent glows.
- Use the same color values as the landing-page design system.

Inside Settings:
- **Use stock macOS appearance.** Don't try to skin native controls. Native forms feel right and are accessible.

## Accessibility

- All custom views: provide `.accessibilityLabel`.
- Switcher: announce focused Space ("Code, Space 2 of 5") via `.accessibilityValue`.
- Status item: `accessibilityLabel = "Zone — active space: \(name)"`.
- Respect `NSWorkspace.shared.accessibilityDisplayShouldReduceMotion` — disable cross-fades.
- Full keyboard nav in Settings (default with SwiftUI form rows).

## App icon

- Use a simple, bold glyph that reads at 16×16 (status bar) and 1024×1024 (app icon).
- Generate the full icon set with `actool` from a single 1024 PNG.
- Status bar icon must be **template** (monochrome) by default — let macOS tint it. The colored-by-Space behavior is achieved by **not** marking it template and setting `image.isTemplate = false`, then setting `image = tinted(symbol, with: color)`.
