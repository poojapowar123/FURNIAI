
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../../data/products";

interface WishlistState {
  items: Product[];
}

const savedWishlist = localStorage.getItem("furniai-wishlist");

const initialState: WishlistState = {
  items: savedWishlist ? JSON.parse(savedWishlist) as Product[] : [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    toggleWishlist: (state, action: PayloadAction<Product>) => {
      const exists = state.items.some(
        (item) => item.id === action.payload.id
      );

      if (exists) {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id
        );
      } else {
        state.items.push(action.payload);
      }
    },

    removeFromWishlist: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },
  },
});

export const {
  toggleWishlist,
  removeFromWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
