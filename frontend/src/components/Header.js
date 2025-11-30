import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogIn } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { getCartCount } = useCart();
  const navigate = useNavigate();
  const cartCount = getCartCount();
  
  // Check if user is logged in
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  React.useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
    setIsLoggedIn(false);
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <>
      {/* Top Promotional Bar */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <span className="top-bar-text">Premium Educational Products by Mathemystic Innovations</span>
            <span className="top-bar-text">📦 Free Delivery on orders above ₹500</span>
          </div>
        </div>
      </div>

      <header className="navigation-header">
        <div className="container">
          <div className="header-content">
            {/* Logo - Company */}
            <Link to="/" className="navigation-logo-brand">
              <img 
                src="https://customer-assets.emergentagent.com/job_thoughttoink/artifacts/lik210rq_Logo%20%285%29.png" 
                alt="Mathemystic Innovations"
                className="brand-logo-image"
              />
              <div className="brand-name-text">
                <span className="company-name">Mathemystic Innovations</span>
                <span className="company-tagline">Educational Excellence</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="navigation-menu">
              <Link to="/" className="navigation-link">Home</Link>
              <Link to="/about" className="navigation-link">About Us</Link>
              <div className="nav-dropdown">
                <span className="navigation-link dropdown-trigger">Our Products</span>
                <div className="dropdown-menu">
                  <Link to="/shop" className="dropdown-item-nav">
                    <div className="product-item-nav">
                      <span className="product-name-nav">Think</span>
                      <span className="product-desc-nav">Educational Books & Workbooks</span>
                    </div>
                  </Link>
                  <a 
                    href="https://www.myplubo.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="dropdown-item-nav"
                  >
                    <div className="product-item-nav">
                      <span className="product-name-nav">MYplubo</span>
                      <span className="product-desc-nav">Premium Learning Solutions</span>
                    </div>
                  </a>
                </div>
              </div>
              <Link to="/contact" className="navigation-link">Contact</Link>
            </nav>

            {/* Utilities */}
            <div className="navigation-utilities">
              {/* User Account */}
              <div className="user-menu-wrapper">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="user-button"
                  aria-label="User account"
                >
                  <User size={20} />
                </button>
                
                {userMenuOpen && (
                  <div className="user-dropdown">
                    {isLoggedIn ? (
                      <>
                        <div className="dropdown-item user-info-dropdown">
                          <User size={16} />
                          <span>{currentUser?.name}</span>
                        </div>
                        <Link to="/account" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>My Account</Link>
                        <Link to="/orders" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>My Orders</Link>
                        <button onClick={handleLogout} className="dropdown-item">Logout</button>
                      </>
                    ) : (
                      <>
                        <Link to="/login" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>
                          <LogIn size={16} />
                          Sign In
                        </Link>
                        <Link to="/register" className="dropdown-item" onClick={() => setUserMenuOpen(false)}>Create Account</Link>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Cart */}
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
              <Link to="/about" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <Link to="/shop" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Shop by Grade</Link>
              <Link to="/shop" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Shop by Subject</Link>
              <Link to="/contact" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
              <div className="mobile-nav-divider"></div>
              {isLoggedIn ? (
                <>
                  <div className="mobile-nav-user">{currentUser?.name}</div>
                  <Link to="/account" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>My Account</Link>
                  <Link to="/orders" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>My Orders</Link>
                  <button onClick={handleLogout} className="mobile-nav-link">Logout</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                  <Link to="/register" className="mobile-nav-link" onClick={() => setMobileMenuOpen(false)}>Create Account</Link>
                </>
              )}
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
