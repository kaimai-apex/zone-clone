import type { Metadata } from "next";
import { SubpageLayout } from "@/components/subpage-layout";

export const metadata: Metadata = {
  title: "Changelog — Zone",
  description: "Release history for Zone.",
};

export default function ChangelogPage() {
  return (
    <SubpageLayout
      title="Changelog"
      description="There is no public release history for this template build yet. When you ship, replace this page with dated entries or point to GitHub Releases."
      back={{ href: "/", label: "Home" }}
    >
      <h2>Unreleased</h2>
      <ul>
        <li>Template marketing site + engineering docs scaffold.</li>
        <li>Native macOS app implementation tracked separately in Xcode per README.</li>
      </ul>
    </SubpageLayout>
  );
}
