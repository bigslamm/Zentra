import Styled from "styled-components";

const CardGrid = Styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 2rem;
  padding:0rem 3rem;
  
  justify-content: space-around; 
  background-color:#b8e1261a;  
`;

const Container = Styled.div`
 margin:2rem 2rem;
 padding:1rem;
 background:#8A38F51A;
 border-radius:16.8px;
  
 `;
const pic3 = "pic3.png";

const AliExpress = "AliExpress.jpg";
const Jumia = "Jumia.jpg";
const Hisense = "Hisense.jpg";
const Shein = "Shein.jpg";
const Zara = "Zara.jpg";

const ImgCard = Styled.img`
    height:3rem;
    width:100%;
`;

export default function Trusted() {
  return (
    <Container>
      <CardGrid>
        <ImgCard src={AliExpress} />
        <ImgCard src={Jumia} />
        <ImgCard src={Hisense} />
        <ImgCard src={Shein} />
        <ImgCard src={Zara} />
      </CardGrid>
    </Container>
  );
}
