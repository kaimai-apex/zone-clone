import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Privacy Policy — Zone",
  description: "Privacy policy for Zone — local-first, minimal network surface.",
};

export default function PrivacyPage() {
  return (
    <SubpageLayout
      title="Privacy Policy"
      description="Zone is designed for a privacy-sensitive audience: productivity and focus, not data harvesting."
      back={{ href: "/", label: "Home" }}
    >
      <h2>Data we do not collect</h2>
      <p>
        The macOS app does not include analytics SDKs, crash reporters that upload without consent, or
        fingerprinting. Session and Space metadata stay in your local SwiftData store; license state stays
        in your Keychain.
      </p>

      <h2>Network use from the app</h2>
      <ul>
        <li>
          <strong>License validation</strong> — periodic HTTPS calls to your chosen license vendor when you
          activate or refresh a license.
        </li>
        <li>
          <strong>Sparkle updates</strong> — fetches the signed appcast XML and update archive from your
          servers.
        </li>
      </ul>
      <p>No other automatic telemetry is enabled by default in this reference implementation.</p>

      <h2>This marketing site</h2>
      <p>
        Hosting providers and any analytics you add to the static site (for example Plausible or Vercel
        Analytics) may log requests at the edge. Configure those services according to your own privacy
        commitments.
      </p>

      <h2>Contact</h2>
      <p>Add a support email or form URL here before launch.</p>
    </SubpageLayout>
  );
}
