import Styled from "styled-components";

const NewImage = Styled.img`
  width: 100%;
  /* width: 134px; */
  height:150px;
  object-fit: contain;
  display: block;
  padding:0.5rem;
 
  `;

const ImageContainer = Styled.div`
  border-radius: 0.2rem;
  background-color: #FFFFFF;
  /* padding:1rem; */
  border-radius:1rem;
  height:150px;
  width:200px;
  overflow:hidden;
  border-radius: 16.8px;
  box-shadow: 0px 1.79px 4.49px 1.79px #8A38F566;

  transition: all 0.25s;
`;
const ProductName = Styled.p`
justify-content:center;
align-items:center;
  
`;

const NewContainer =Styled.div`
  display:flex;
  flex-direction:column;
  gap:1rem;
`
export default function NewArrivalsItem({ product }) {
  const { name, description, category, price, imageUrl: image, id } = product;
  console.log(product, "loll");

  // console.log(product, "loll");
  return (
    <>
      <NewContainer>
        <ImageContainer>
          <NewImage src={image} alt={name}></NewImage>
        </ImageContainer>

        <ProductName>{name}</ProductName>
      </NewContainer>
    
    </>
  );
}
