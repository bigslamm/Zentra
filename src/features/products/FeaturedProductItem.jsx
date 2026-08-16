import Styled from "styled-components";
import {
  Card,
  ImageContainer,
  ProductImage,
  Category,
  ProductTitle,
  Description,
  Price,
  AddButton,
  RatingRow,
  CardInner,
} from "./FeaturedCardStyles";
import { BsCartCheck } from "react-icons/bs";
import { Link } from "react-router";
import { addItem, getCurrentQuantityById } from "../cart/CartSlice";
import { useDispatch } from "react-redux";
const NewImage = Styled.img`
  width: 100%;
  /* width: 134px; */
  height:150px;
  object-fit: contain;
  display: block;
  padding:0.5rem;
 
  `;

// const ImageContainer = Styled.div`
//   border-radius: 0.2rem;
//   background-color: #FFFFFF;
//   /* padding:1rem; */
//   border-radius:1rem;
//   height:150px;
//   width:200px;
//   overflow:hidden;
//   border-radius: 16.8px;
//   box-shadow: 0px 1.79px 4.49px 1.79px #8A38F566;

//   transition: all 0.25s;
// `;
const CartDiv = Styled.div`
  display:flex;
  gap:1rem;
  border: none;
  width:fit-content;
  /* justify-content:center; */
  align-items:center;
  background: #7c3aed;
  color: #ffffff;
  font-weight: 600;
  font-size: 1rem;

  padding: 1rem;

  border-radius: 0.8rem;

  font-weight: 600;

  cursor: pointer;

  transition: all 0.2s;

  &:hover {
    background: #6d28d9;
  };
`;
export default function FeaturedProductItem({ product }) {
  const { name, description, category, price, imageUrl: image, id } = product;
  console.log(product, "loll");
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
  // console.log(product, "loll");
  return (
    <Card>
      <CardInner>
        <ProductImage src={image} alt={name} />
        <Category>Category : {category}</Category>
        <ProductTitle>{name}</ProductTitle>
        <Price>${price}</Price>
        <CartDiv>
          <AddButton onClick={handleAddToCart}>Add to Cart</AddButton>
          <div>
            <BsCartCheck />
          </div>
        </CartDiv>
      </CardInner>
      {/* <Link to="/cart">Opeen cart &rarr;</Link> */}
    </Card>
  );
}
