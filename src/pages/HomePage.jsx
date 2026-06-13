import HeroSection from "../components/HeroSection";
import NewArrivals from "../components/NewArrivals";
import PagNav from "../components/PageNav";

export default function HomePage() {
  return (
    <main>
      <div className="height">
        <PagNav />
        <HeroSection />
        <NewArrivals />
      </div>
    </main>
  );
}

// import Logo from "./images/hero/Logo.svg";

// import Heroimg from "./images/hero/Hero-img.svg";
// import Bag from "./images/product-images/bag.svg"



// export default function HomePage() {
//   return (
//     <>
//       <Header />
//       <Main />

//     </>
//   );
// }

// function Header() {
//   return (
//     <header className="header">
//       <a href="#">
//         <img className="logo" alt="Zentra Logo" src={Logo} />
//       </a>

//       <nav className="main-nav">
//         <ul className="main-nav-list">
//           <li>
//             <a className="main-nav-link" href="#how">
//               Home
//             </a>
//           </li>
//           <li>
//             <a className="main-nav-link" href="#meals">
//               New Arrivals
//             </a>
//           </li>
//           <li>
//             <a className="main-nav-link" href="#testimonials">
//               Shop
//             </a>
//           </li>
//           <li>
//             <a className="main-nav-link" href="#pricing">
//               Help
//             </a>
//           </li>
//           <li>
//             <a className="main-nav-link nav-cta" href="#cta">
//               Account
//             </a>
//           </li>
//         </ul>
//       </nav>

//       <div className="header-icon">
//         <CiSearch />

//         <BsCartCheck />
//       </div>
//     </header>
//   );
// }

// function Main() {
//   return (
//     <main>
//       <Herosection />
//       <NewArrivals />
//     </main>
//   );
// }

// function NewArrivals() {
//   return (
//     <div className="section-new-arrivals">
//       <div>
//         <p>Explore our new items in stock</p>
//         <h1> New Arrivals</h1>
//         <div className="product-image-box">
//           <img className="p-hero-img" alt=" " src={Bag} />
//           <img className="p-hero-img" alt=" " src={Bag} />
//           <img className="p-hero-img" alt=" " src={Bag} />
//           <img className="p-hero-img" alt=" " src={Bag} />
//           <img className="p-hero-img" alt="" src={Bag} />
//           <img className="p-hero-img" alt="" src={Bag} />
//           <img className="p-hero-img" alt="" src={Bag} />
//         </div>
//       </div>
//     </div>
//   );
// }

// function secondpage(){

// }
