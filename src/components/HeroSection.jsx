export default function HeroSection() {
  return (
    <section className="section-hero">
      <div className="hero">
        <div className="hero-text-box">
          <h1 className="header-primary">Shop with Full Confidence</h1>

          <div className="hero-description">
            <p>
              Everything you need , from electroics to groceries all in one
              place
            </p>
            <p>Fast delivery,trusted sellers, and unbeatable deals</p>
          </div>
          <a href="#" className="btn">
            Explore Now
          </a>
        </div>
        <div className="hero-img-box">
          <img
            className="hero-img"
            alt="Closeup Shot of Cool Looking Afro-American Girl Posing with Some Shopping Bags - Edited "
            src="/hero/Hero-img.svg"
          />
        </div>
      </div>
    </section>
  );
}
