import HeroSection from "../ui/HeroSection";
import NewArrivals from "../features/products/NewArrivals";
import PagNav from "../ui/PageNav";
import ThirdHero from "../ui/ThirdHero";
import FeaturedProducts from "../features/products/FeaturedProducts";
import Trusted from "../ui/Trusted";
import Suscribe from "../ui/Suscribe";
import FooterSection from "../ui/FooterSection";

export default function Home() {
  return (
    <main>
      <PagNav />
      <HeroSection />
      <NewArrivals />
      <ThirdHero />
      <FeaturedProducts />
      <Trusted />
      <Suscribe />
      <FooterSection/>
    </main>
  );
}
