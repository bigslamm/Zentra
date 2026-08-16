import Styled from "styled-components";

// const Img = Styled.img`
// height:100%;
// width:100%;
// `;
const suscribe = "Suscribe.png";
const Div = Styled.div`
    background-image: url("/Suscribe.png");
    background-size: cover;
    background-position: center;
    /* height:30rem; */
    height:35rem;
    overflow:hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius:16.8px;
    margin:2rem;
`;

const Overlay = Styled.div`
  position: absolute;
  /* inset: 0; */

  background: rgba(0, 0, 0, 0.45);
`;

const Content = Styled.div`
  position: relative;
  z-index: 2;

  text-align: center;
  max-width: 90rem;
  width: 100%;

  padding: 0 3rem;
`;

const Heading = Styled.h3`
  font-size: 3rem;
  font-weight: 700;
  color: white;
  font-family:"Poppins"
  font-weight:700;

  margin-bottom: 1rem;
`;

const Description = Styled.p`
  color: white;
  font-size: 1.4rem;
  font-weight:400;
  margin-bottom: 4rem;
`;
const Form = Styled.form`
  max-width: 80rem;
  margin: 0 auto;

  display: flex;
`;

const Input = Styled.input`
  flex: 1;

  border: none;
  outline: none;

  padding: 2rem 2rem;

  border-radius: 2rem 0 0 2rem;

  font-size: 1.8rem;
`;

const Button = Styled.button`
  border: none;

  padding: 0 4rem;

  background: #7c3aed;

  color: white;
  font-size: 2rem;
  font-weight: 600;

  border-radius: 0 2rem 2rem 0;

  cursor: pointer;
`;

export default function Suscribe() {
  return (
    <div>
      <Div>
        <Overlay />
        <Content>
          <Heading>Subscribe To Our Newsletter</Heading>
          <Description>Get informed about our latest updates</Description>
          <Form>
            <Input type="email" placeholder="Enter your email" />

            <Button>Subscribe</Button>
          </Form>
        </Content>
        {/* </Overlay> */}
      </Div>
    </div>
  );
}
