import { HomeHero } from "@/components/sections/HomeHero/HomeHero";
import { ProduceScatter } from "@/components/sections/ProduceScatter/ProduceScatter";
import { HOME_HERO, PRODUCE } from "@/content/site";

export default function HomePage() {
  return <HomeHero {...HOME_HERO} decoration={<ProduceScatter items={PRODUCE} />} />;
}
