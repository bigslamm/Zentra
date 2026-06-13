import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import Login from "./pages/LoginPage";
import ProductPage from "./pages/ProductPage";
import Help from "./pages/Help";
import PageNotFound from "./pages/PageNotFound";
import ProductDescription from "./pages/ProductDescription";
import { ProductsProvider } from "./contexts/ProductsContext";

export default function App() {
  return (
    <ProductsProvider>
      <BrowserRouter>
        <Routes>
          <Route index path="home" element={<HomePage />} />
          <Route path="home" element={<HomePage />} />
          <Route path="login" element={<Login />} />
          <Route path="product" element={<ProductPage />} />
          <Route path="/productdescription/:id" element={<ProductDescription />} />
          
          <Route />
          <Route path="help" element={<Help />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </ProductsProvider>
  );
}

const Users = [
  {
    id: 1,
    username: "john",
    password: "1234",
  },

  {
    id: 2,
    username: "mike",
    password: "1234",
  },

  {
    id: 3,
    username: "sarah",
    password: "1234",
  },

  {
    id: 4,
    username: "emma",
    password: "1234",
  },

  {
    id: 5,
    username: "alex",
    password: "1234",
  },
];

const Products = [
  {
    id: 1,
    title: "NikeAirMax",
    price: 120,
    description: "Comfortable running shoe",
    ratings: [2, 3, 4, 5, 6],
  },

  {
    id: 2,
    title: "Adidas Runner",
    price: 90,
    description: "Lightweight sneaker",
    ratings: [],
  },

  {
    id: 3,
    title: "Puma Flex",
    price: 75,
    description: "Daily wear shoe",
    ratings: [],
  },

  {
    id: 4,
    title: "Jordan Retro",
    price: 200,
    description: "Basketball sneaker",
    ratings: [],
  },

  {
    id: 5,
    title: "New Balance 550",
    price: 150,
    description: "Classic street shoe",
    ratings: [],
  },
];
