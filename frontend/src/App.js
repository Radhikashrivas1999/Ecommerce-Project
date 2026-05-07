import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Login from './components/Login';
import Register from './components/Register';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [buyNowItem, setBuyNowItem] = useState(null);
  const [user, setUser] = useState(null);
  const [authView, setAuthView] = useState('login'); // 'login' or 'register'

  // Check if user is already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  useEffect(() => {
    if (user) {
      const fetchProducts = async () => {
        try {
          const { data } = await axios.get('/api/products');
          setProducts(data);
        } catch (err) {
          console.error('Error fetching products:', err);
        }
      };
      fetchProducts();
    }
  }, [user]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleRegisterSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setCart([]);
    setShowCheckout(false);
    localStorage.removeItem('user');
    localStorage.removeItem('userToken');
  };

  const addToCart = (product) => {
    setCart((currentCart) => {
      const itemExists = currentCart.find((item) => item._id === product._id);
      if (itemExists) {
        return currentCart.map((item) =>
          item._id === product._id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...currentCart, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item._id !== productId));
  };

  const handleBuyNow = (product) => {
    setBuyNowItem([{ ...product, qty: 1 }]);
    setShowCheckout(true);
  };

  const handleOrderSuccess = () => {
    setCart([]);
    setBuyNowItem(null);
    setShowCheckout(false);
  };

  // Show login/register if not authenticated
  if (!user) {
    return (
      <div className="app">
        {authView === 'login' ? (
          <Login 
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={() => setAuthView('register')}
          />
        ) : (
          <Register 
            onRegisterSuccess={handleRegisterSuccess}
            onSwitchToLogin={() => setAuthView('login')}
          />
        )}
      </div>
    );
  }

  return (
    <div className="app">
      <Header cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} user={user} onLogout={handleLogout} />
      <main className="main-content">
        {showCheckout ? (
          <Checkout 
            cart={buyNowItem || cart} 
            onOrderSuccess={handleOrderSuccess}
          />
        ) : (
          <>
            <ProductList products={products} addToCart={addToCart} onBuyNow={handleBuyNow} />
            <Cart cart={cart} removeFromCart={removeFromCart} onCheckout={() => setShowCheckout(true)} />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
