import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Persistence & licensing — Zone Engineering",
  description: "SwiftData models, UserDefaults keys, Keychain trial/license, Sparkle updates, and privacy posture.",
};

export default function PersistencePage() {
  return (
    <SubpageLayout
      title="Persistence & licensing"
      description="Local-first data, Keychain-backed trial integrity, vendor-agnostic license activation, Sparkle for updates, and zero telemetry by default."
      back={{ href: "/engineering", label: "Engineering" }}
    >
      <h2>SwiftData</h2>
      <p>
        Single container for <code className="text-white/60">Space</code> and{" "}
        <code className="text-white/60">Session</code>. Default store under{" "}
        <code className="text-white/60">~/Library/Application Support/Zone/</code>.
      </p>

      <h2>UserDefaults</h2>
      <table>
        <thead>
          <tr>
            <th>Key</th>
            <th>Purpose</th>
            <th>Default</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code className="text-white/60">Zone.launchAtLogin</code>
            </td>
            <td>Launch agent</td>
            <td>false</td>
          </tr>
          <tr>
            <td>
              <code className="text-white/60">Zone.switcherHotkey</code>
            </td>
            <td>Encoded shortcut</td>
            <td>⌘0</td>
          </tr>
          <tr>
            <td>
              <code className="text-white/60">Zone.missionControlOverlayEnabled</code>
            </td>
            <td>Kill-switch</td>
            <td>true</td>
          </tr>
          <tr>
            <td>
              <code className="text-white/60">Zone.onboardingCompleted</code>
            </td>
            <td>First-run gate</td>
            <td>false</td>
          </tr>
          <tr>
            <td>
              <code className="text-white/60">Zone.idleTimeoutMinutes</code>
            </td>
            <td>Idle session split</td>
            <td>5</td>
          </tr>
        </tbody>
      </table>

      <h2>Trial & license</h2>
      <p>
        14-day trial from first launch; store trial start in Keychain (service{" "}
        <code className="text-white/60">app.zone.trial</code>) so reinstalling the app does not reset the
        clock. Licensed installs store email, key, activation timestamp, and server signature under{" "}
        <code className="text-white/60">app.zone.license</code>. Validate on launch and weekly online with a
        30-day offline grace if the network fails. Revoked keys clear storage and fall back to expired rules.
      </p>
      <p>
        After trial: keep switcher + menu tinting; pause edits to identities, time tracking, wallpaper,
        Shortcuts, and Mission Control overlay; show a persistent Settings banner with a buy CTA.
      </p>

      <h2>Updates & privacy</h2>
      <p>
        Sparkle with EdDSA appcast, optional 24h cadence plus launch check. Logging via{" "}
        <code className="text-white/60">os.Logger</code> subsystem <code className="text-white/60">app.zone.app</code>{" "}
        to <code className="text-white/60">~/Library/Logs/Zone/Zone.log</code>. No in-app telemetry — if you
        need install counts, measure DMG downloads on the marketing site (e.g. Plausible) instead of phoning
        home from the app.
      </p>

      <p>
        Legal copy for the web lives in <a href="/terms">Terms</a>, <a href="/privacy">Privacy</a>, and{" "}
        <a href="/refund">Refunds</a> — starter templates you should have reviewed for your jurisdiction.
      </p>
    </SubpageLayout>
  );
}
