import ProductCard from "./ProductCard";
import { useProducts } from "./useProducts";
import { useSearchParams } from "react-router-dom";

import styled from "styled-components";

export const Grid = styled.div`
  min-width: 440px;
  margin: 0 3rem;
  padding: 0rem auto;
  /* background-color: #f5f5f5; */

  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  height: 100rem;

  /* @media (max-width: 992px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
*/
`;

export default function ProductGrid() {
  const { isLoading, error, products } = useProducts();

  const [searchParams] = useSearchParams();

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>{error.message}</p>;

  console.log(products);
  const filterValue = searchParams.get("discount") || "all";
  console.log(filterValue);
   

  let filteredProducts;
  if (filterValue === "all") filteredProducts = products;
  if (filterValue === "electronics")
    filteredProducts = products.filter(
      (cabin) => cabin.category === "Electronics",
    );
   if (filterValue === "clothing")
    filteredProducts = products.filter(
      (cabin) => cabin.category === "Clothing",
    );
  if (filterValue === "footwear")
    filteredProducts = products.filter((cabin) => cabin.category == "Footwear");


  return (
    <Grid>
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Grid>
  );
}
