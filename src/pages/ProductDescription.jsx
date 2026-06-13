import PagNav from "../components/PageNav";
import ProductDetails from "../components/ProductDetails";
import ProductPage from "./ProductPage";
import Footer from "../components/Footer";
import { CartButton } from "../components/CartButton";
import Selector from "../components/Selector";

export default function ProductDescription() {
  return (
    <div>
      <PagNav />
      <ProductDetails />
      <Selector/>
      {/* <ProductImage />
        <ProductInfo />
      </ProductDetails>
      <ProductDescription />
      <ProductReviews />
      <RelatedProducts /> */}
      <CartButton />
      <Footer />
    </div>
  );
}
