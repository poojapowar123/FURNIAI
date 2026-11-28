
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cart/cartSlice";
import wishlistReducer from "./wishlist/wishlistSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});

store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "furniai-cart",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "furniai-wishlist",
    JSON.stringify(state.wishlist.items)
  );
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
