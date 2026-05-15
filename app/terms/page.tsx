import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Terms of Service — Zone",
  description: "Terms of service for the Zone macOS application and website.",
};

export default function TermsPage() {
  return (
    <SubpageLayout
      title="Terms of Service"
      description="High-level terms for a solo or small-team distribution. Replace with counsel-reviewed documents before taking money."
      back={{ href: "/", label: "Home" }}
    >
      <h2>License grant</h2>
      <p>
        Purchasing a license grants you a non-exclusive, non-transferable right to run the Zone macOS
        application on computers you control, subject to Apple&apos;s platform rules and the technical
        constraints described in our engineering documentation (no Mac App Store build; private APIs).
      </p>

      <h2>No warranties</h2>
      <p>
        The software is provided as-is. macOS updates may change private behaviors (Spaces detection,
        Mission Control UI). We will attempt reasonable updates but cannot guarantee uninterrupted
        operation.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, the authors are not liable for indirect, incidental, or
        consequential damages arising from use or inability to use the app — including lost productivity or
        data loss. You are responsible for backups.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not reverse engineer the app to remove license checks, do not resell license keys, and do not use
        the app to violate workplace policies or applicable law.
      </p>
    </SubpageLayout>
  );
}
