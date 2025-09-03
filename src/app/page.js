import Collections from "./sections/homeSections/Collections";
import CTA from "./sections/homeSections/CTA";
import FeatureProducts from "./sections/homeSections/FeatureProducts";
import HomeBanner from "./sections/homeSections/HomeBanner";

export default function Home() {
  return (
    <div >
      <HomeBanner />
      <Collections />
      <FeatureProducts />
      <CTA />
    </div>
  );
}
