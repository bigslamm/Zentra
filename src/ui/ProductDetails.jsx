// import { useProducts } from "../contexts/ProductsContext";
// import StarRating from "./StarRating";
// import { useEffect } from "react";
// import { useParams } from "react-router-dom";

// function ProductDetails() {
//   const { id } = useParams();

//   const { currentProduct, getProduct, isLoading } = useProducts();

//   // useEffect(() => {
//   //   getProduct(2);
//   // }, [2, getProduct]);
//    useEffect(
//      function () {
//        getProduct(id);
//      },
//      [id],
//    );

//    const { name, price, ratings, description, category, image } = currentProduct;

//   if (isLoading) return <p>Loading...</p>;

//   return (
//     <div>
//       <h1>{name}</h1>
//       <p>{description}</p>
//       <p>${price}</p>
//       <StarRating rating={ratings} />
//     </div>
//   );
// }

// export default ProductDetails;
