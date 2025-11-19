import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../features/products/productsSlice';
import ProductCard from './ProductCard';


// Ye component Redux se products.items data read karta hai
// aur har product ko card form me show karta hai.

export default function ProductList(){
  const dispatch = useDispatch();
  const { items, status, error } = useSelector(state => state.products);

  useEffect(() => { if (status === 'idle') dispatch(fetchProducts()); }, [status, dispatch]);

  if (status === 'loading') return <p>Loading products...</p>;
  if (status === 'failed') return <p>Error: {error}</p>;

  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:12}}>
      {items.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
