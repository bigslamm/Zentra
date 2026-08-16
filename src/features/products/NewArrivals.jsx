import Styled from "styled-components";
import { useProducts } from "./useProducts";
import NewArrivalsItem from "./NewArrivalsItem";
// const NewArrivalsSection = Styled.div`
// padding: 0rem 4rem;
// /* background-color: #d55252; */
// `;

const Grid = Styled.div`
  /* min-width: 440px; */
  /* margin: 0rem 2rem; */
  min-width: 440px;
  padding: 0rem auto;

  display: grid;
  grid-template-columns: repeat(6, 1fr);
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

export default function NewArrivals() {
  const { isLoading, error, products } = useProducts();

  console.log(products, "products arrivals");
  const newArrivals =
    products
      ?.slice()
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 6) || [];

  console.log(newArrivals, "nn");

  return (
    <>
      <Container>
        <TextContainer>
          <Text>Explore our Recent items in Stock</Text>
        </TextContainer>
        <SecHeading>New Arrivals</SecHeading>

        <Grid>
          {newArrivals.map((product) => (
            <NewArrivalsItem key={product.id} product={product} />
          ))}
        </Grid>
      </Container>
    </>
  );
}
