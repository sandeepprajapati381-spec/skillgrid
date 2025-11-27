import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const cartCount = getCartCount();

  return (
    <header className="navigation-header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="navigation-logo">
            <span className="logo-think">Th</span>
            <span className="logo-ink">ink</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="navigation-menu">
            <Link to="/" className="navigation-link">Home</Link>
            <Link to="/about" className="navigation-link">About Think</Link>
            <Link to="/shop" className="navigation-link">Shop by Grade</Link>
            <Link to="/shop" className="navigation-link">Shop by Subject</Link>
            <Link to="/contact" className="navigation-link">Contact</Link>
          </nav>

          {/* Utilities */}
          <div className="navigation-utilities">
            <button
              onClick={() => navigate('/cart')}
              className="cart-button"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav className="mobile-navigation">
            <Link to="/" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link to="/about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About Think</Link>
            <Link to="/shop" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Shop by Grade</Link>
            <Link to="/shop" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Shop by Subject</Link>
            <Link to="/contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
