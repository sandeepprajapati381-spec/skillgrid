import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-section">
            <div className="footer-brand">
              <img 
                src="https://customer-assets.emergentagent.com/job_thoughttoink/artifacts/lik210rq_Logo%20%285%29.png" 
                alt="Mathemystic Innovations"
                className="footer-logo-image"
              />
              <div className="footer-brand-content">
                <div className="footer-company-name">Mathemystic Innovations</div>
                <div className="footer-product-brand">
                  <span className="footer-think">Th<span className="footer-ink">ink</span></span>
                  <span className="footer-slogan">Where Thought Becomes Ink</span>
                </div>
              </div>
            </div>
            <p className="footer-description">
              Premium educational publishing for discerning learners.
              Transforming education through thoughtful content.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <nav className="footer-links">
              <Link to="/" className="footer-link">Home</Link>
              <Link to="/about" className="footer-link">About Us</Link>
              <Link to="/shop" className="footer-link">Shop</Link>
              <Link to="/contact" className="footer-link">Contact</Link>
            </nav>
          </div>

          {/* Support */}
          <div className="footer-section">
            <h4 className="footer-heading">Support</h4>
            <nav className="footer-links">
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Refund Policy</a>
              <a href="#" className="footer-link">Terms of Service</a>
              <a href="#" className="footer-link">Shipping Info</a>
            </nav>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4 className="footer-heading">Get in Touch</h4>
            <div className="footer-contact">
              <div className="contact-item">
                <Mail size={16} />
                <span>hello@think.edu</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+91 98765 43210</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} Think Educational Publishing. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
