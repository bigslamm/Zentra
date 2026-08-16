import styled from "styled-components";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addItem, getCurrentQuantityById } from "../cart/CartSlice";
import {
  Card,
  ImageContainer,
  ProductImage,
  Category,
  ProductTitle,
  Description,
  BottomRow,
  Price,
  AddButton,
  RatingRow,
  CardInner,
} from "./ProductCardStyles";
export default function ProductCard({ product }) {
  const dispatch = useDispatch();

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
  return (
    <Card>
      <CardInner>
        <ProductImage src={image} alt={name} />
        <Category>Category : {category}</Category>

        <ProductTitle>{name}</ProductTitle>

        <Description>{description}</Description>

        <BottomRow>
          <Price>${price}</Price>

          <AddButton onClick={handleAddToCart}>Add to Cart</AddButton>
        </BottomRow>

        <RatingRow>{/* ⭐⭐⭐⭐⭐ <span>{rating}</span> */}</RatingRow>
      </CardInner>
      <Link to="/cart">Opeen cart &rarr;</Link>
    </Card>
  );
}
