import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';


export default function Recommendations() {
  const { recommendations, status } = useSelector(s => s.rec);
  const dispatch = useDispatch();

  if (status === 'idle') return null;
  if (status === 'loading') return <p>Finding recommendations...</p>;
  if (recommendations.length === 0) return <p>No recommendations found.</p>;

  return (
    <div className="recommend-container">
      <h3>Recommended Products</h3>
      <div className="recommend-grid">
        {recommendations.map(p => (
          <div key={p.id} className="recommend-card">
            <img src={p.image} alt={p.title} />
            <p>{p.title}</p>
            <p><b>${p.price}</b></p>
            <button onClick={() => dispatch(addToCart(p))}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
