import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Mock login - simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to admin dashboard
      navigate('/admin');
    }, 1500);
  };

  return (
    <div className="admin-login-container">
      {/* Left Half - Visual */}
      <div className="admin-login-visual">
        <img
          src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&h=1200&fit=crop&q=80"
          alt="Elegant fountain pen on journal"
          className="admin-login-image"
        />
        <div className="admin-login-overlay"></div>
        <div className="admin-login-visual-content">
          <div className="visual-quote">
            <p className="quote-text">"Where every thought finds its perfect expression"</p>
            <p className="quote-author">— Thought To Ink</p>
          </div>
        </div>
      </div>

      {/* Right Half - Login Form */}
      <div className="admin-login-form-wrapper">
        <div className="admin-login-form-container">
          {/* Logo */}
          <div className="admin-login-logo">
            <span className="login-logo-thought">Thought</span>
            <span className="login-logo-to">To</span>
            <span className="login-logo-ink">Ink</span>
          </div>

          {/* Welcome Header */}
          <div className="admin-login-header">
            <h1 className="login-title">Welcome back, Creator</h1>
            <p className="login-subtitle">Sign in to your admin account</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="admin-login-form">
            <div className="login-form-field">
              <label htmlFor="email" className="login-label">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="login-input"
                placeholder="admin@thoughttoink.com"
                required
              />
            </div>

            <div className="login-form-field">
              <label htmlFor="password" className="login-label">Password</label>
              <div className="login-password-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="login-input"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="login-form-options">
              <label className="remember-checkbox">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#" className="forgot-password-link">Forgot Password?</a>
            </div>

            <button
              type="submit"
              className="login-submit-button"
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Footer */}
          <div className="admin-login-footer">
            <p className="login-footer-text">
              Need help? <a href="#" className="login-footer-link">Contact Support</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
