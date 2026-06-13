import { CategoryTabs } from "../components/CategoryTabs";
import HeroBanner from "../components/HeroBanner";
import PagNav from "../components/PageNav";
import ProductGrid from "../components/ProductGrid";



export default function ProductPage() {
  return (
    <div>
      <PagNav />
      <HeroBanner />
      <CategoryTabs />
      <ProductGrid/>
    </div>
  );
}
