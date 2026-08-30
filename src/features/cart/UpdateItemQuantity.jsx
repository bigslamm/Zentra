// import Button from '../../ui/Button';
import { useDispatch } from "react-redux";
import { increaseItemQuantity, decreaseItemQuantity } from "./CartSlice";
import styled from "styled-components";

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
export const QuantityLabel1 = styled.p`
  margin: 0 0 8px;

  font-size: 14px;
  color: #333;
`;
export const Quantity1 = styled.span`
  min-width: 35px;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 14px;
`;

export const QuantityControl1 = styled.div`
  display: flex;
  align-items: center;

  height: 38px;

  overflow: hidden;

  border-radius: 8px;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.08);
`;

export const QuantityButton1 = styled.button`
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
    <>
      {/* <QuantityControl1>
        <p>Quantity</p>
        <QuantityButton1
          onClick={() => dispatch(decreaseItemQuantity(productId))}
        >
          -
        </QuantityButton1>

        <Quantity1>{currentQuantity}</Quantity1>

        <QuantityButton1
          onClick={() => dispatch(increaseItemQuantity(productId))}
        >
          +
        </QuantityButton1>
      </QuantityControl1> */}

      <QuantityWrapper>
        <QuantityLabel>Quantity :</QuantityLabel>

        <QuantityBox>
          <QuantityBtn
            onClick={() => dispatch(decreaseItemQuantity(productId))}
          >
            -
          </QuantityBtn>
          <Quantity1>{currentQuantity}</Quantity1>
          <QuantityBtn
            onClick={() => dispatch(increaseItemQuantity(productId))}
          >
            +
          </QuantityBtn>
        </QuantityBox>
      </QuantityWrapper>
    </>
  );
}
