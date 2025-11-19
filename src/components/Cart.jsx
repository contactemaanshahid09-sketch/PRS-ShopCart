import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, decrementQty } from "../features/cart/cartSlice";
import { fetchRecommendations } from "../features/rec/recSlice";


export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0).toFixed(2);

  return (
    <div className="cart-container">
      <h3 className="cart-title">🛒 Cart</h3>

      {items.length === 0 && <p>Cart is empty</p>}

      {items.map((i) => (
        <div key={i.id} className="cart-item">
          <div className="cart-row">
            <img src={i.image} alt={i.title} className="cart-img" />

            <div className="cart-info">
              <p className="cart-title-text">{i.title}</p>
              <p className="cart-qty">Qty: {i.qty}</p>
            </div>

            <div className="cart-price">${i.price.toFixed(2)}</div>
          </div>

          <div className="cart-btns">
            <button onClick={() => dispatch(decrementQty(i.id))}>-</button>
            <button
              className="cart-btn-remove"
              onClick={() => dispatch(removeFromCart(i.id))}
            >
              Remove
            </button>
            <button
              className="cart-btn-rec"
              onClick={() => dispatch(fetchRecommendations([i]))}
            >
              Get Recommendations
            </button>
          </div>
        </div>
      ))}

      <hr />
      <p className="cart-total">Total: ${total}</p>
    </div>
  );
}
