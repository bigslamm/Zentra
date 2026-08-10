import styled from "styled-components";

export const CartContainer = styled.main`
  width: min(90%, 1200px);
  margin: 80px auto 100px;

  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const CartList = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 48px;
`;

export const CartItem = styled.article`
  width: 100%;
  min-height: 220px;

  padding: 28px 40px;

  display: grid;
  grid-template-columns: 180px 1fr 230px;
  align-items: center;
  gap: 50px;

  background: #fff;
  border-radius: 12px;

  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
`;

export const ProductImage = styled.img`
  width: 150px;
  height: 150px;

  object-fit: contain;

  justify-self: center;
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const Category = styled.p`
  margin: 0 0 12px;

  font-size: 11px;
  font-style: italic;
  color: #7c3aed;
`;

export const ProductName = styled.h2`
  max-width: 600px;

  margin: 0 0 25px;

  font-size: 24px;
  line-height: 1.25;
  font-weight: 700;
  color: #111;
`;

export const QuantityLabel = styled.p`
  margin: 0 0 8px;

  font-size: 14px;
  color: #333;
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

export const Quantity = styled.span`
  min-width: 35px;

  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 14px;
`;

export const PriceSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

export const Price = styled.p`
  margin: 0 0 15px;

  font-size: 52px;
  line-height: 1;
  font-weight: 700;

  color: #7c3aed;
`;

export const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 55px;

  font-size: 14px;

  span {
    color: #facc15;
    letter-spacing: 3px;
    font-size: 17px;
  }

  strong {
    color: #111;
  }
`;

export const TotalContainer = styled.div`
  width: 100%;

  margin-top: 75px;
  padding: 35px 70px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: #f1e9ff;
`;

export const TotalLabel = styled.h2`
  margin: 0;

  font-size: 42px;
  font-weight: 700;
  color: #000;
`;

export const TotalPrice = styled.span`
  font-size: 56px;
  font-weight: 700;
  color: #7c3aed;
`;

export const PaymentButton = styled.button`
  margin-top: 70px;

  width: 400px;
  height: 72px;

  border: none;
  border-radius: 20px;

  background: #7c3aed;
  color: white;

  font-size: 21px;
  font-weight: 700;

  cursor: pointer;

  transition:
    transform 0.2s,
    background 0.2s;

  &:hover {
    background: #6d28d9;
    transform: translateY(-2px);
  }

  span {
    margin-left: 12px;
    font-size: 22px;
  }
`;
