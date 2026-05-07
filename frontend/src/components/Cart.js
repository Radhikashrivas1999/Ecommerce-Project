import React from 'react';

function Cart({ cart, removeFromCart, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <aside className="cart-panel">
      <h2>Shopping Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item._id} className="cart-item">
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.qty} x ₹{item.price.toFixed(2)}</p>
                </div>
                <button onClick={() => removeFromCart(item._id)}>Remove</button>
              </li>
            ))}
          </ul>
          <div className="cart-total">
            <strong>Total:</strong> ₹{total.toFixed(2)}
          </div>
          {onCheckout && (
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          )}
        </>
      )}
    </aside>
  );
}

export default Cart;
