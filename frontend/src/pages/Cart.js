import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container section-padding">
        <div className="empty-cart">
          <ShoppingBag size={64} strokeWidth={1} />
          <h2 className="heading-1">Your Cart is Empty</h2>
          <p className="body-large">Discover our collection of premium educational books</p>
          <button className="btn-primary" onClick={() => navigate('/shop')}>
            Start Shopping
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="hero-medium">Shopping Cart</h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  className="cart-item-image"
                  onClick={() => navigate(`/product/${item.id}`)}
                />

                <div className="cart-item-details">
                  <h3
                    className="heading-3 cart-item-title"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    {item.title}
                  </h3>
                  <p className="body-small cart-item-meta">
                    {item.grade} • {item.subject}
                  </p>
                  <div className="cart-item-price">
                    <span className="price-current">₹{item.price}</span>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <div className="quantity-selector">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="quantity-btn"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="quantity-btn"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="btn-remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="cart-item-subtotal">
                  <span className="price-current">₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <h3 className="heading-2">Order Summary</h3>

            <div className="summary-row">
              <span className="body-regular">Subtotal</span>
              <span className="body-regular">₹{getCartTotal()}</span>
            </div>

            <div className="summary-row">
              <span className="body-regular">Shipping</span>
              <span className="body-small">Calculated at checkout</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-row summary-total">
              <span className="heading-3">Total</span>
              <span className="heading-3">₹{getCartTotal()}</span>
            </div>

            <button
              className="btn-primary btn-full"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </button>

            <button
              className="btn-secondary btn-full"
              onClick={() => navigate('/shop')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
