import { configureStore } from "@reduxjs/toolkit";

import useReducer from "./features/user/userSlice";

import cartSlice from "./features/cart/cartSlice.jsx";

const store = configureStore({
  reducer: {
    user: useReducer,
    cart: cartSlice,
  },
});

export default store;
