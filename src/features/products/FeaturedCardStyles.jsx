import styled from "styled-components";

export const Card = styled.article`
  background: #ffffff;
  padding: 1rem;
  /* width: 430px; */
  height: 350px;
  /* margin-top: 1rem; */
  border-radius: 16.8px;
  box-shadow:
    0 2px 10px rgba(0, 0, 0, 0.04),
    0 6px 20px rgba(0, 0, 0, 0.04);

  transition: all 0.25s;

  &:hover {
    transform: translateY(-4px);
  }
`;
export const CardInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const ImageContainer = styled.div`
  height: 20rem;

  display: flex;
  justify-content: center;
  align-items: center;

  margin-bottom: 2rem;
`;

export const ProductImage = styled.img`
  height: 150px;
  object-fit: contain;
`;

export const Category = styled.p`
  color: #7c3aed;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 150%;
`;

export const ProductTitle = styled.h3`
  font-size: 22.4px;
  font-weight: 700;
  line-height: 1.3;
  /* margin-bottom: 1rem; */
  font-style: Bold;
  color: #000000;
`;

export const Description = styled.p`
  /* font-family: "Lato", sans-serif; */
  font-size: 1rem;
  font-weight: 400;
  font-style: Regular;
  line-height: 150%;
  color: #1e1e1e;
`;

// export const BottomRow = styled.div`
//   display: flex;

//   justify-content: space-between;
//   align-items: center;

//   /* margin-bottom: 1.5rem; */
// `;

export const Price = styled.span`
  font-size: 1.8rem;
  font-weight: 700;
  color: #7c3aed;
`;

export const AddButton = styled.button`
  border: none;
  
  background: #7c3aed;
  color: #ffffff; 
  font-weight: 600;
  font-size: 1rem;

  /* padding: 1rem 1.8rem; */

  /* border-radius: 0.8rem; */

  font-weight: 600;

  cursor: pointer;

  transition: all 0.2s;

  &:hover {
    background: #6d28d9;
  }
`;

export const RatingRow = styled.div`
  font-size: 1.3rem;

  display: flex;
  gap: 0.5rem;
  align-items: center;

  span {
    color: #444;
    font-size: 1.2rem;
  }
`;
