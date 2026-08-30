import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";


import Home from "./pages/Home";
import Login from "./pages/Login";
import ProductPage from "./pages/ProductPage";
import Help from "./pages/Help";
import PageNotFound from "./pages/PageNotFound";
import C from "./pages/C"
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import GlobalStyles from "./styles/GlobalStyles";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      <GlobalStyles />
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="product" element={<ProductPage />} />
          <Route />
          <Route path="help" element={<Help />} />
          <Route path="fakeC" element={<C />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="order" element={<OrderPage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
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
