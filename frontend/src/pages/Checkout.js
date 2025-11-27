import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, CreditCard, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod'
  });

  const shippingCost = 50;
  const total = getCartTotal() + shippingCost;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock order placement
    setOrderPlaced(true);
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="container section-padding">
        <div className="order-success">
          <div className="success-icon">
            <Check size={48} strokeWidth={1} />
          </div>
          <h1 className="hero-medium">Order Placed Successfully!</h1>
          <p className="body-large">
            Thank you for your order. You will receive a confirmation email shortly.
          </p>
          <p className="body-regular">
            Order ID: <strong>THINK-{Date.now().toString().slice(-8)}</strong>
          </p>
          <button className="btn-primary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="hero-medium">Checkout</h1>

        <div className="checkout-layout">
          {/* Checkout Form */}
          <div className="checkout-form">
            <form onSubmit={handleSubmit}>
              {/* Shipping Information */}
              <div className="form-section">
                <div className="section-header-checkout">
                  <Truck size={20} />
                  <h2 className="heading-2">Shipping Information</h2>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      className="form-input"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      className="form-input"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label">Address *</label>
                  <textarea
                    name="address"
                    className="form-input form-textarea"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={3}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      name="city"
                      className="form-input"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">State *</label>
                    <input
                      type="text"
                      name="state"
                      className="form-input"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      className="form-input"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="form-section">
                <div className="section-header-checkout">
                  <CreditCard size={20} />
                  <h2 className="heading-2">Payment Method</h2>
                </div>

                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="cod"
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleInputChange}
                    />
                    <div className="payment-option-content">
                      <span className="payment-title">Cash on Delivery</span>
                      <span className="payment-description">Pay when you receive the order</span>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleInputChange}
                    />
                    <div className="payment-option-content">
                      <span className="payment-title">Credit/Debit Card</span>
                      <span className="payment-description">Secure online payment</span>
                    </div>
                  </label>

                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="upi"
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleInputChange}
                    />
                    <div className="payment-option-content">
                      <span className="payment-title">UPI Payment</span>
                      <span className="payment-description">Pay via UPI apps</span>
                    </div>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn-primary btn-full">
                Place Order
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3 className="heading-2">Order Summary</h3>

            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.title} className="summary-item-image" />
                  <div className="summary-item-details">
                    <p className="body-small">{item.title}</p>
                    <p className="body-small">Qty: {item.quantity}</p>
                  </div>
                  <span className="body-small">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="summary-calculations">
              <div className="summary-row">
                <span className="body-regular">Subtotal</span>
                <span className="body-regular">₹{getCartTotal()}</span>
              </div>

              <div className="summary-row">
                <span className="body-regular">Shipping</span>
                <span className="body-regular">₹{shippingCost}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row summary-total">
                <span className="heading-3">Total</span>
                <span className="heading-3">₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
