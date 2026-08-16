import styled from "styled-components";
const StyledHeroSection = styled.div`
    background-color: #ffffff;
    padding: 0rem 0 1.6rem 0;

    background-color: blue;
  
`;

const HeroBox = styled.div`
  max-width: 120rem;
  margin: 0 auto;
  padding: 0 3rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  background-color: yellow;
  gap: 9.6rem;
`;

export default function HeroSection() {
  return (
    <section className="hero">
      <>
        <div className="hero-text-box">
          <h1 className="header-primary">
            Shop with <span className="full-confidence">Full Confidence</span>
          </h1>

          <div className="hero-description">
            <p>
              Everything you need , from electroics to groceries all in one
              place
            </p>
            <p>Fast delivery,trusted sellers, and unbeatable deals</p>
          </div>

          <div className="hero-btn">
            <a href="#" className="btn">
              Shop Now &rarr;
            </a>

            <a href="#" className="btn-right">
              Learn More
            </a>
          </div>
        </div>

        <div className="hero-img-box">
          <div className="hero-shape"></div>

          <div className="accent accent-1"></div>
          <div className="accent accent-2"></div>

          <div className="floating-card">
            <div className="icon-circle">★</div>

            <div>
              <p>Great deals.</p>
              <p>Happier you.</p>
            </div>
          </div>

          <img
            className="hero-img"
            alt="Shopping woman"
            src="/hero/Hero-img.png"
          />
        </div>
      </>
    </section>
  );
}
