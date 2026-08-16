import Styled from "styled-components";
import { useProducts } from "./useProducts";
import FeaturedProductItem from "./FeaturedProductItem";
// const NewArrivalsSection = Styled.div`
// padding: 0rem 4rem;
// /* background-color: #d55252; */
// `;

const Grid = Styled.div`
  /* min-width: 440px; */
  /* margin: 0rem 2rem; */
  min-width: 440px;
  padding: 0rem auto;
  margin-top:-1rem;

  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 2rem;
  /* height: 100rem; */
  `;
const Text = Styled.p`
  font-size:1rem;
  background-color:#7C3AED33;
  display:inline;
`;
const TextContainer = Styled.div`
  
`;

const SecHeading = Styled.h2`
 font-family: "Poppins", sans-serif;
 font-size:3rem;
 font-weight:700;
 color: #000000
 font-size:3rem;
 `;
const Container = Styled.div`
 margin:0rem 2rem;
 display:flex;
 flex-direction:column;
 gap:2rem;  
 `;

export default function FeaturedProducts() {
  const { isLoading, error, products } = useProducts();
 function handleAddToCart() {
   const newItem = {
     productId: id,
     name,
     quantity: 1,
     price,
     totalPrice: price * 1,
     image,
   };

   dispatch(addItem(newItem));
 }
  console.log(products, "products arrivals");
  const featuredProducts =
    products?.filter((product) => product.Featured) || [];

  console.log(featuredProducts);

  return (
    <>
      <Container>
        {/* <TextContainer>
          {/* <Text>Featured Products</Text> */}
        {/* </TextContainer>  */}
        <SecHeading>Featured Products</SecHeading>

        <Grid>
          {featuredProducts.map((product) => (
            <FeaturedProductItem key={product.id} product={product} />
          ))}
        </Grid>
      </Container>
    </>
  );
}
