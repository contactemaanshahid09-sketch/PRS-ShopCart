import React from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
// import './App.css';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} style={{width:120, height:120, objectFit:'contain'}}/>
      <h4>{product.title}</h4>
      <p className="price">${product.price}</p>
      <button onClick={() => dispatch(addToCart(product))}>Add to Cart</button>
    </div>
  );
}
