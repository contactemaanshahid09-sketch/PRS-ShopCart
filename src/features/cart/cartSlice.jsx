import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] }, // items: [{id, title, price, qty, ...}]
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existing = state.items.find(i => i.id === product.id);  //check if product is already in the cart
      if (existing) existing.qty += 1;
      else state.items.push({ ...product, qty: 1 });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);  //action.payload has product id
    },
    decrementQty: (state, action) => {
      const id = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) {
        if (item.qty > 1) item.qty -= 1;
        else state.items = state.items.filter(i => i.id !== id);
      }
    },
    clearCart: (state) => { state.items = []; } //empty fulll cart
  },
});

export const { addToCart, removeFromCart, decrementQty, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
