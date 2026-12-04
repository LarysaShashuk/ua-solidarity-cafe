import { ComingSoon } from "@/components/sections/ComingSoon/ComingSoon";
import { SunflowerBanner } from "@/components/sections/SunflowerBanner/SunflowerBanner";
import { COMING_SOON, SUNFLOWER_BANNER } from "@/content/site";

/** Placeholder home page. The real one is built from `HomeHero` with `HOME_HERO` and `PRODUCE`. */
export default function HomePage() {
  return <ComingSoon {...COMING_SOON} banner={<SunflowerBanner {...SUNFLOWER_BANNER} />} />;
}
