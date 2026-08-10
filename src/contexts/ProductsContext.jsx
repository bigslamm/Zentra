import {
  createContext,
  useState,
  useEffect,
  useContext,
  useReducer,
  useCallback,
} from "react";

const BASE_URL = "http://localhost:8000";

const ProductsContext = createContext();

const initialState = {
  products: [],
  isLoading: false,
  error: null,
  currentProduct: {},
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };

    case "products/loaded":
      return { ...state, isLoading: false, products: action.payload };

    case "product/loaded":
      console.log(action.payload);
      return { ...state, isLoading: false, currentProduct: action.payload };

    case "product/created":
      return {
        ...state,
        isLoading: false,
        products: [...state.products, action.payload],
        currentProduct: action.payload,
      };

    case "product/deleted":
      return {
        ...state,
        isLoading: false,
        products: state.products.filter(
          (product) => product.id !== action.payload,
        ),
        currentProduct: {},
      };
    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    default:
      throw new Error("Unknown action type");
  }
}

function ProductsProvider({ children }) {
  const [{ products, isLoading, error, currentProduct }, dispatch] = useReducer(
    reducer,
    initialState,
  );
  console.log("current", currentProduct);

  useEffect(function () {
    async function fetchProducts() {
      dispatch({ type: "loading" });
      try {
        const res = await fetch(`${BASE_URL}/products`);
        const data = await res.json();
        dispatch({ type: "products/loaded", payload: data });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading products...",
        });
      }
    }
    fetchProducts();
  }, []);

  const getProduct = useCallback(
    async function getProduct(id) {
      console.log(id, "id");
      if (Number(id) === currentProduct.id) return;

      dispatch({ type: "loading" });

      try {
        const res = await fetch(`${BASE_URL}/products/${id}`);
        const data = await res.json();
        console.log("fetched data", data);
        dispatch({ type: "product/loaded", payload: data });
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading the product...",
        });
      }
    },
    [currentProduct.id],
  );

  async function createProduct(newProduct) {
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        body: JSON.stringify(newProduct),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const data = await res.json();
      dispatch({ type: "product/created", payload: data });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error creating the product...",
      });
    }
  }

  async function deleteProduct(id) {
    dispatch({ type: "loading" });
    try {
      await fetch(`${BASE_URL}/products/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "product/deleted", payload: id });
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the product...",
      });
    }
  }

  return (
    <ProductsContext.Provider
      value={{
        products,
        isLoading,
        currentProduct,
        error,
        getProduct,
        createProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

function useProducts() {
  const context = useContext(ProductsContext);
  if (context === undefined)
    throw new Error("ProductsContext was used outside the context provider");
  return context;
}

// export { ProductsProvider, useProducts };
