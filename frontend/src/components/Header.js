import React from 'react';
import './Header.css';

function Header({ cartCount, user, onLogout }) {
  return (
    <header className="header">
      <div className="header-left">
        <div className="brand">MERN Ecommerce</div>
      </div>
      
      <div className="header-right">
        {user && (
          <div className="user-info">
            <span className="user-name">👤 {user.name}</span>
            <button onClick={onLogout} className="logout-btn">Logout</button>
          </div>
        )}
        <div className="cart-summary">🛒 Cart: {cartCount}</div>
      </div>
    </header>
  );
}

export default Header;
