// import Button from '../../ui/Button';
import { useDispatch } from "react-redux";
import { increaseItemQuantity, decreaseItemQuantity } from "./cartSlice";
import styled from "styled-components";

export const QuantityLabel = styled.p`
  margin: 0 0 8px;

  font-size: 14px;
  color: #333;
`;
export const Quantity = styled.span`
  min-width: 35px;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 14px;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;

  height: 38px;

  overflow: hidden;

  border-radius: 8px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
`;

export const QuantityButton = styled.button`
  width: 38px;
  height: 100%;

  border: none;
  background: #fff;

  font-size: 18px;
  cursor: pointer;

  transition: background 0.2s;

  &:hover {
    background: #f3e8ff;
  }
`;

export default function UpdateItemQuantity({ productId, currentQuantity }) {
  const dispatch = useDispatch();

  return (
    <QuantityControl>
      <p>Quantity</p>
      <QuantityButton
      
        onClick={() => dispatch(decreaseItemQuantity(productId))}
      >
        -
      </QuantityButton>

      <Quantity>{currentQuantity}</Quantity>

      <QuantityButton
        onClick={() => dispatch(increaseItemQuantity(productId))}
      >
        +
      </QuantityButton>
    </QuantityControl>
  );
}
