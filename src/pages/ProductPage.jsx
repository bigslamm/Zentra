// import { CategoryTabs } from "../features/products/FilterOperations";
import { FilterOperations } from "../features/products/FilterOperations";
import HeroBanner from "../ui/HeroBanner";
import PagNav from "../ui/PageNav";
import ProductGrid from "../features/products/ProductGrid";

export default function ProductPage() {
  return (
    <div>
      <FilterOperations />
      <PagNav />
      <HeroBanner />
      {/* <CategoryTabs /> */}
      {/* <ProductGrid /> */}
      <ProductGrid/>
    </div>
  );
}
