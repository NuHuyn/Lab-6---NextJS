import { configureStore, createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { totalAmount: 0 },
  reducers: {
    addItem(state, action) {
      state.totalAmount += action.payload;
    },
    clearCart(state) {
      state.totalAmount = 0;
    },
  },
});

export const { addItem, clearCart } = cartSlice.actions;

export const store = configureStore({
  reducer: { cart: cartSlice.reducer },
});
