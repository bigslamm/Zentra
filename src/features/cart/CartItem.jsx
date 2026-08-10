// import Button from "../../ui/Button";
import { formatCurrency } from "../../utils/helpers";
import DeleteItem from "./DeleteItem";
// import { useSelector } from "react-redux";
import UpdateItemQuantity from "./updateItemQuantity";
import { useSelector } from "react-redux";
import { getCurrentQuantityById } from "./cartSlice";
import { ProductImage } from "../products/ProductCardStyles";
import {Link} from "react-router-dom";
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

function CartItem({ item }) {
  const { productId, name, quantity, totalPrice, image, price } = item;
  console.log(item);
  const currentQuantity = useSelector(getCurrentQuantityById(productId));
  const totalCartQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalCartPrice);

  return (
    <>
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
