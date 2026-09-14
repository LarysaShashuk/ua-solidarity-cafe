import type { Metadata } from "next";
import { CafeHero } from "@/components/sections/CafeHero/CafeHero";
import { Gallery } from "@/components/sections/Gallery/Gallery";
import { Reasons } from "@/components/sections/Reasons/Reasons";
import { SunflowerBanner } from "@/components/sections/SunflowerBanner/SunflowerBanner";
import { VisitInfo } from "@/components/sections/VisitInfo/VisitInfo";
import { CAFE_HERO, GALLERY, REASONS, SUNFLOWER_BANNER, VISIT_INFO } from "@/content/site";

export const metadata: Metadata = {
  title: "Café",
  description: "Every Saturday at Le Poste, Place du Jeu de Balle 62, Brussels. Lunch, company and the Marolles brocante outside the door.",
};

export default function CafePage() {
  return (
    <>
      <CafeHero {...CAFE_HERO} />
      <VisitInfo {...VISIT_INFO} />
      <Reasons {...REASONS} />
      <SunflowerBanner {...SUNFLOWER_BANNER} />
      <Gallery {...GALLERY} />
    </>
  );
}
