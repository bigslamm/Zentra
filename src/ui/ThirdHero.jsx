import Styled from "styled-components";

const Container = Styled.div`
 margin:2rem 4rem;  
 `;
const CardGrid = Styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
  height:600px;
    
`;

const LeftGrid = Styled.div`
  background-color:blue;
  height:auto;
  border-radius: 16.8px;
  overflow: hidden;
  position:relative;
    
`;

const LeftContent = Styled.div`
 position: absolute;
  top: 2rem;
  left: 2rem;
  color: white;
  font-size: 2.4rem;
  font-weight: 700;
  z-index: 10;
  
`;
const LeftImage = Styled.img`
  width: 100%;
  height: 100%;
  display: block;
  /* border-radius: 94px; */
  object-fit:fill;
`;

const RightGrid = Styled.div`
    display:flex;
    background-color: violet;
    flex-direction:column;
    gap:1rem;
`;

const Up = Styled.div`
  background-color: #cd6c1d;
  background-color:blue;
  height:280px;
  border-radius: 16.8px;
  overflow: hidden;
`;
const Down = Styled.div`
  background-color: rgb(205, 29, 32);
  background-color:blue;
  height:300px;
  border-radius: 16.8px;
  overflow: hidden;
`;

const UpImage = Styled.img`
  width: 100%;
  height: 100%;
  display: block;
  /* border-radius: 94px; */
  object-fit:fill;
  
`;

const DownImage = Styled.img`
  width: 100%;
  height: 100%;
  display: block;
  /* border-radius: 94px; */
  object-fit:fill;
  
`;

const pic1 = "pic1.jpg";
const pic2 = "pic2.png";
const pic3 = "pic3.png";

export default function ThirdHero() {
  return (
    <>
      <Container>
        <CardGrid>
          <LeftGrid>
            <LeftImage src={pic1} />

            <LeftContent>
              Shop as low as $3000 on new stocks 50% discount sale{" "}
            </LeftContent>
          </LeftGrid>

          <RightGrid>
            <Up>
              <UpImage src={pic2}></UpImage>
            </Up>
            <Down>
              <DownImage src={pic3}></DownImage>
            </Down>
          </RightGrid>
        </CardGrid>
      </Container>
    </>
  );
}
