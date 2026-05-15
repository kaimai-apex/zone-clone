"use client";

import { DndToggleMockup } from "@/components/mockups/dnd-toggle";
import { MenuBarMockup } from "@/components/mockups/menu-bar";
import { MissionControlMockup } from "@/components/mockups/mission-control";
import { ShortcutKeysMockup } from "@/components/mockups/shortcut-keys";
import { SpacePillsMockup } from "@/components/mockups/space-pills";
import { TimeBarsMockup } from "@/components/mockups/time-bars";
import { WallpaperMockup } from "@/components/mockups/wallpaper";
import { FeatureCard } from "@/components/feature-card";
import { featureIconMap } from "@/components/feature-icons";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { features, featuresHeader } from "@/lib/content";
import { cn } from "@/lib/cn";

const spanClass = {
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
} as const;

function MockupFor({ id }: { id: (typeof features)[number]["id"] }) {
  switch (id) {
    case "name":
      return <SpacePillsMockup />;
    case "switch":
      return <ShortcutKeysMockup />;
    case "focus":
      return <DndToggleMockup />;
    case "time":
      return <TimeBarsMockup />;
    case "mission":
      return <MissionControlMockup />;
    case "wallpaper":
      return <WallpaperMockup />;
    case "menubar":
      return <MenuBarMockup />;
    default:
      return null;
  }
}

export function FeaturesGrid() {
  return (
    <Section className="border-t border-[var(--border)]/80">
      <Eyebrow>{featuresHeader.eyebrow}</Eyebrow>
      <h2 className="text-display-lg mt-3 max-w-[720px]">{featuresHeader.heading}</h2>

      <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {features.map((f) => {
          const Icon = featureIconMap[f.icon];
          return (
            <FeatureCard
              key={f.id}
              accent={f.accent}
              icon={Icon}
              title={f.title}
              description={f.description}
              className={cn(spanClass[f.cols.lg], f.fullWidth && "lg:min-h-[420px]")}
            >
              <MockupFor id={f.id} />
            </FeatureCard>
          );
        })}
      </div>
    </Section>
  );
}
