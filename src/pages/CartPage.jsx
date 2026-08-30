import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { formatCurrency } from "../utils/helpers";
import CartItem from "../features/cart/cartItem";
import { getCart } from "../features/cart/cartSlice";
import { clearCart } from "../features/cart/cartSlice";

import {
  CartList,
  // CartItem,
  ProductImage,
  ProductInfo,
  Category,
  ProductName,
  QuantityLabel,
  QuantityControl,
  QuantityButton,
  Quantity,
  PriceSection,
  Price,
  Rating,
  TotalContainer,
  TotalLabel,
  TotalPrice,
  PaymentButton,
} from "./CartPageStyles";
import styled from "styled-components";

export const CartContainer = styled.div`
  max-width: 120rem;

  margin: 0 auto;

  padding: 5rem 4rem 8rem;

  min-height: 100vh;
`;
export default function CartPage() {
  const username = useSelector((state) => state.user.username);

  const cart = useSelector(getCart);

  const dispatch = useDispatch();
  if (!cart.length) return <p>empty add some items</p>;

  return (
    <div>
      <h2>Hello {username} User</h2>
      <CartContainer>
        {cart.map((item) => (
          <CartItem item={item} key={item.productId} />
        ))}
      </CartContainer>
      <button onClick={() => dispatch(clearCart())}>
        Clear cart
      </button>
    </div>
  );
}
