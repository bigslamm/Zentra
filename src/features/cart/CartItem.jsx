// import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import DeleteItem from "./DeleteItem";
// import { useSelector } from "react-redux";
import UpdateItemQuantity from "./updateItemQuantity";
import { useSelector } from "react-redux";
import { getCurrentQuantityById } from "./cartSlice";
import { ProductImage } from "../products/ProductCardStyles";
import { Link } from "react-router-dom";
import { getTotalCartPrice } from "./CartSlice";
import { getTotalCartQuantity } from "./CartSlice";
import styled from "styled-components";
const CartImage = styled.img`
  vertical-align: top;
  border: 0;
  width: auto;
  max-width: 100%;
  height: 128px;
  width: 128px;
  object-fit: contain;
`;
export const CartContainer = styled.div`
  max-width: 120rem;

  margin: 0 auto;

  padding: 5rem 4rem 8rem;

  min-height: 100vh;
`;
export const CartCard = styled.div`
  background: #c72323;

  display: grid;
  grid-template-columns: 12rem 1fr 18rem;

  align-items: center;

  padding: 2.4rem;

  border-radius: 1.2rem;

  box-shadow: 0 0.4rem 2rem rgba(0, 0, 0, 0.08);

  margin-bottom: 3rem;
`;

export const ProductImg = styled.img`
  width: 8rem;
  height: 10rem;
  object-fit: contain;
`;
export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const Category = styled.p`
  font-size: 0.9rem;
  color: #7c3aed;
  margin: 0;
`;

export const ProductName = styled.h2`
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0;

  max-width: 42rem;
`;

export const QuantityWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

export const QuantityLabel = styled.p`
  font-size: 1.2rem;
  margin: 0;
`;

export const QuantityBox = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 1.2rem;

  width: 5.5rem;
  height: 2.8rem;

  background: white;

  border-radius: 0.6rem;

  box-shadow: 0 0.2rem 0.8rem rgba(0, 0, 0, 0.1);
`;

export const QuantityBtn = styled.button`
  border: none;
  background: none;

  cursor: pointer;

  font-size: 1.2rem;
`;

export const PriceBox = styled.div`
  display: flex;
  flex-direction: column;

  align-items: flex-end;
  justify-content: center;

  gap: 1rem;
`;

export const Price = styled.h2`
  font-size: 4.8rem;
  color: #7c3aed;

  font-weight: 700;

  margin: 0;
`;

export const RatingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  font-size: 1.2rem;
`;

export const Stars = styled.span`
  color: #facc15;
`;

export const RatingValue = styled.span`
  font-weight: 600;
`;

export const TotalContainer = styled.div`
  margin-top: 5rem;

  background: #f1e8ff;

  padding: 3.5rem 8rem;

  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const TotalLabel = styled.h2`
  font-size: 3rem;
  font-weight: 700;
  margin: 0;
`;

export const TotalPrice = styled.h2`
  font-size: 5rem;
  font-weight: 700;

  color: #7c3aed;

  margin: 0;
`;

function CartItem({ item }) {
  const { productId, name, quantity, totalPrice, image, price } = item;
  console.log(item);
  const currentQuantity = useSelector(getCurrentQuantityById(productId));
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  return (
    <>
      <CartCard>
        <ProductImg src={image} alt={name} />
        <ProductInfo>
          <Category>• category</Category>

          <ProductName>{name}</ProductName>

          <UpdateItemQuantity
            productId={productId}
            currentQuantity={currentQuantity}
          />
        </ProductInfo>

        <PriceBox>
          <Price>${price}</Price>

          <RatingRow>
            <Stars>★★★★★</Stars>

            <RatingValue>3.9</RatingValue>
          </RatingRow>
        </PriceBox>
      </CartCard>
      <li>
        <CartImage src={image} alt={name} />
        <p>
          {quantity}&times; {name}
        </p>
        <div>
          <UpdateItemQuantity
            productId={productId}
            currentQuantity={currentQuantity}
          />
          <DeleteItem productId={productId} />
        </div>
        <p>{price}</p>
        <p>total{totalCartPrice}</p>
      </li>

      <Link to="/order">Proceed to Checkout &rarr;</Link>
    </>
  );
}

export default CartItem;
