import { configureStore } from "@reduxjs/toolkit";

import useReducer from "./features/user/userSlice";

import cartSlice from "./features/cart/CartSlice";

const store = configureStore({
  reducer: {
    user: useReducer,
    cart: cartSlice,
  },kma
});

export default store;
