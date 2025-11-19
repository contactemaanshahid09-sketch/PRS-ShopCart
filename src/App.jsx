import React from 'react';
import './App.css';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Recommendations from './components/Recommendations';



export default function App(){
  return (
    <div style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:20, padding:20}}>
      <div className="shop-header">
        <h1>MiNi ShOp</h1>
        <svg
        className="wave-underline"
        viewBox="0 0 500 50"
        preserveAspectRatio="none"
        >
        <path
          d="M0,20 C150,60 350,-20 500,20"
          fill="none"
          stroke="#d1a46d"
          strokeWidth="4"
        >
        </path>
        </svg>

        
        <ProductList />
      </div>

      <aside>
        <Cart />
        <Recommendations />
      </aside>
    </div>
  );
}
