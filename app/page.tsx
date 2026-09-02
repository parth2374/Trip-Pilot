import { Button } from "@/components/ui/button";
import Image from "next/image";
import Hero from "./_components/Hero";
import { PopularCityList } from "./_components/PopularCityList";
import { ParallaxHeroImages } from "@/components/ui/parallax-hero-images";
import { ParallaxHeroImagesDemo } from "./_components/ParallaxHeroImagesDemo";
import { WorldMapDemo } from "./_components/WorldMapDemo";
import FeaturesSectionDemo from "@/components/features-section-demo-1";
import { FeatureSectionDemo } from "./_components/FeatureSectionDemo";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <PopularCityList />
      <WorldMapDemo />
      <FeatureSectionDemo />
      <ParallaxHeroImagesDemo />
      <Footer />
    </div>
  );
}