import { DemoVideo } from "@/components/demo-video";
import { FeaturesGrid } from "@/components/features-grid";
import { FinalCta } from "@/components/final-cta";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="relative">
        <Hero />
        <DemoVideo />
        <FeaturesGrid />
        <FinalCta />
        <Footer />
      </main>
    </>
  );
}
