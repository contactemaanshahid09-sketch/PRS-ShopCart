import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice';
import recReducer from '../features/rec/recSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    rec: recReducer,
  },
});
