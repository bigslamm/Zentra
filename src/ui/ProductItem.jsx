// import { useParams, useSearchParams } from "react-router-dom";
// import { useState } from "react";
// import { Link } from "react-router-dom";

// import { useProducts } from "../contexts/ProductsContext";
// import { CartButton } from "./CartButton";
// import StarRating from "./StarRating";

// function ProductItem({ product }) {
//   const { currentProduct, deleteProduct } = useProducts();

//   const { name, price, ratings, description, category, image } = product;

//   function handleClick(e) {
//     e.preventDefault();
//     deleteProduct(product.id);
//   }

//   return (
//     <li className="product-item">
//       <Link to={`/productdescription/${product.id}`}>
//         <div className="product-image">
//           <img src={image} />
//         </div>

//         <h3 className="product-title">{name}</h3>
//         <p className="product-category">{category}</p>
//         <p className="product-description">{description}</p>
//         <span className="product-price">${price}</span>
//         <CartButton />
//         <StarRating rating={ratings} />

//         <p>{ratings}</p>
//       </Link>
//     </li>
//   );
// }

// export default ProductItem;
