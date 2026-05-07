import React, { useState } from 'react';
import axios from 'axios';
import './Checkout.css';

function Checkout({ cart, onOrderSuccess }) {
  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('credit-card');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const calculateTotals = () => {
    const itemsPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const taxPrice = itemsPrice * 0.1; // 10% tax
    const shippingPrice = itemsPrice > 100 ? 0 : 10; // Free shipping over $100
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    return { itemsPrice, taxPrice, shippingPrice, totalPrice };
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress({ ...shippingAddress, [name]: value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!shippingAddress.address || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country) {
        setError('Please fill in all shipping address fields');
        setLoading(false);
        return;
      }

      const { itemsPrice, taxPrice, shippingPrice, totalPrice } = calculateTotals();

      const user = JSON.parse(localStorage.getItem('user'));
      const orderData = {
        orderItems: cart.map(item => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item._id,
        })),
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
        user: user ? user._id : null,
      };

      // Create order
      const orderResponse = await axios.post('/api/orders', orderData);
      const orderId = orderResponse.data._id;

      // Process payment
      const paymentData = {
        paymentMethod,
        amount: totalPrice,
      };

      await axios.put(`/api/orders/${orderId}/pay`, paymentData);

      alert('Order placed successfully! Order ID: ' + orderId);
      onOrderSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
      console.error('Checkout error:', err);
    } finally {
      setLoading(false);
    }
  };

  const { itemsPrice, taxPrice, shippingPrice, totalPrice } = calculateTotals();

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleCheckout}>
        <div className="checkout-section">
          <h3>Shipping Address</h3>
          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={shippingAddress.address}
            onChange={handleAddressChange}
            required
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={shippingAddress.city}
            onChange={handleAddressChange}
            required
          />
          <input
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={shippingAddress.postalCode}
            onChange={handleAddressChange}
            required
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={shippingAddress.country}
            onChange={handleAddressChange}
            required
          />
        </div>

        <div className="checkout-section">
          <h3>Payment Method</h3>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="credit-card">Credit Card</option>
            <option value="debit-card">Debit Card</option>
            <option value="paypal">PayPal</option>
            <option value="bank-transfer">Bank Transfer</option>
          </select>
        </div>

        <div className="checkout-section">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Items Price:</span>
            <span>₹{itemsPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%):</span>
            <span>₹{taxPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping:</span>
            <span>₹{shippingPrice.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total:</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button type="submit" disabled={loading || cart.length === 0}>
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}


export default Checkout;
