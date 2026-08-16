import Styled from "styled-components";
import { BsTwitter } from "react-icons/bs";
import { BsFacebook } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import Logo from "./Logo";

const Footer = Styled.footer`
  background: #f5f0fa;
  padding: 4rem 2rem;
`;
const FooterTop = Styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1fr;
  gap: 6rem;

  margin-bottom: 4rem;
`;
const BrandSection = Styled.div`
  max-width: 35rem;
`;
// const Logo = Styled.h2`
//   font-size: 3rem;
//   font-weight: 700;
//   color: #7c3aed;

//   margin-bottom: 2rem;
// `;

const Description = Styled.p`
  /* font-size: 1.4rem; */
  /* line-height: 1.7; */
`;
const LinkSection = Styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
`;

const Title = Styled.h3`
  font-size: 2rem; 
  margin-bottom: 1rem;
  /* 1.8 */
`;
const Link = Styled.a`
  color: #444;
  text-decoration: none;

  &:hover {
    color: #7c3aed;
  }
`;

const SocialSection = Styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
`;

const SocialIcons = Styled.div`
  display: flex;
  gap: 2rem;
  /* margin-top: 1rem; */

  svg {
    font-size: 1.4rem;
    color: #7c3aed;
    cursor: pointer;
  }
`;

const Copyright = Styled.div`
  text-align: center;
  font-size: 1.3rem;
  color: #666;
`;

const Text = Styled.p`

  
`;
export default function FooterSection() {
  return (
    <div>
      <Footer>
        <FooterTop>
          <BrandSection>
            <Logo />
            <Description>
              Zentra is your trusted marketplace for everything from fashion to
              electronics — shop with confidence.
            </Description>
          </BrandSection>

          <LinkSection>
            <Title>Quick Links</Title>
            <Link>Home</Link>
            <Link>Shop</Link>
            <Link>Discounts</Link>
            <Link>New Arrivals</Link>
          </LinkSection>

          <LinkSection>
            <Title>Help</Title>
            <Link>Track Order</Link>
            <Link>Shipping</Link>
            <Link>Returns</Link>
            <Link>Refunds</Link>
          </LinkSection>

          <LinkSection>
            <Title>Help</Title>
            <Link>Track Order</Link>
            <Link>Shipping</Link>
            <Link>Returns</Link>
            <Link>Refunds</Link>
          </LinkSection>

          <SocialSection>
            <Title>Socials</Title>
            <Text>Email: support@zentra.com</Text>
            <Text>Phone: +234 800 000 0000</Text>

            <SocialIcons>
              <BsFacebook />
              <BsInstagram />
              <BsTwitter />
            </SocialIcons>
          </SocialSection>
        </FooterTop>

        <Copyright>Zentra © 2025. Built by BigSlam</Copyright>
      </Footer>
    </div>
  );
}
