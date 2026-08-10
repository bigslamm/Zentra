import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { formatCurrency } from "../utils/helpers";
import CartItem from "../features/cart/cartItem";
import { getCart } from "../features/cart/cartSlice";
import { clearCart } from "../features/cart/cartSlice";

import {
  CartContainer,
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
export default function CartPage() {
  const username = useSelector((state) => state.user.username);

  const cart = useSelector(getCart);

  const dispatch = useDispatch();
  if (!cart.length) return <p>empty add some items</p>;

  return (
    <div>
      <h2>Hello {username} User</h2>
      <ul>
        {cart.map((item) => (
          <CartItem item={item} key={item.productId} />
        ))}
      </ul>
      <button onClick={() => dispatch(clearCart())}>
        Clear cart
      </button>
    </div>
  );
}
