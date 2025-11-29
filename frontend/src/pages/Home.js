import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Target, TrendingUp, Eye, Gamepad2, Brain } from 'lucide-react';
import { products, grades, testimonials, pedagogyBenefits } from '../mock';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const navigate = useNavigate();
  const featuredProducts = products.filter(p => p.bestseller).slice(0, 4);

  return (
    <div className="home-page">
      {/* Promotional Banner */}
      <div className="promo-banner">
        <div className="container">
          <div className="promo-content">
            <span className="promo-tag">Limited Time Offer</span>
            <span className="promo-text">Use code <strong>SCHOOL2025</strong> for 20% off on all books</span>
            <span className="promo-badge">FREE DELIVERY on orders above ₹500</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="ink-flow-animation"></div>
            <div className="brand-family">
              <span className="family-label">A Product of Excellence</span>
              <div className="brand-logos">
                <div className="brand-think">
                  <span className="think-th">Th</span><span className="think-ink-subtle">ink</span>
                </div>
                <span className="brand-separator">×</span>
                <a href="https://myplubo.com" target="_blank" rel="noopener noreferrer" className="brand-myplubo">
                  MYplubo
                </a>
              </div>
            </div>
            <h1 className="hero-large">
              Where Thought Becomes <span className="hero-ink">Ink</span>
            </h1>
            <p className="hero-subtitle">
              Premium educational publishing designed for creative minds.
              Transform learning through thoughtful content and elegant design.
            </p>
            
            {/* Trust Badges */}
            <div className="trust-badges">
              <div className="trust-item">
                <div className="trust-icon">📦</div>
                <span>Free Delivery</span>
              </div>
              <div className="trust-item">
                <div className="trust-icon">✓</div>
                <span>Secure Payment</span>
              </div>
              <div className="trust-item">
                <div className="trust-icon">↺</div>
                <span>Easy Returns</span>
              </div>
              <div className="trust-item">
                <div className="trust-icon">★</div>
                <span>Premium Quality</span>
              </div>
            </div>

            <div className="hero-actions">
              <button className="btn-primary" onClick={() => navigate('/shop')}>
                Explore Our Books
                <ArrowRight size={16} />
              </button>
              <button className="btn-secondary" onClick={() => navigate('/about')}>
                Learn Our Story
              </button>
            </div>

            {/* Payment Methods */}
            <div className="payment-methods">
              <span className="payment-label">We Accept:</span>
              <div className="payment-icons">
                <div className="payment-icon">💳</div>
                <div className="payment-icon">🏦</div>
                <div className="payment-icon">📱</div>
                <div className="payment-icon">💵</div>
              </div>
              <span className="payment-text">Credit/Debit • UPI • Wallets • COD</span>
            </div>
          </div>
        </div>
      </section>

      {/* Video Showcase Section */}
      <section className="section-padding video-showcase">
        <div className="container">
          <div className="video-wrapper">
            <div className="video-placeholder">
              <div className="video-overlay">
                <button className="video-play-button" aria-label="Play video">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="32" fill="rgba(51, 51, 51, 0.8)" />
                    <path d="M26 20L44 32L26 44V20Z" fill="#fffef2" />
                  </svg>
                </button>
              </div>
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600&h=900&fit=crop"
                alt="Think Educational Publishing Showcase"
                className="video-thumbnail"
              />
            </div>
            <p className="video-caption">
              Discover how Think transforms education through innovative pedagogy and beautiful design
            </p>
          </div>
        </div>
      </section>

      {/* Grade Selection */}
      <section className="section-padding grade-selection">
        <div className="container">
          <h2 className="heading-1 section-title">Shop by Grade</h2>
          <p className="section-subtitle">
            Find the perfect learning materials tailored to your child's level
          </p>
          <div className="grade-grid">
            {grades.map(grade => (
              <div
                key={grade.id}
                className="grade-card"
                onClick={() => navigate(`/shop?grade=${grade.id}`)}
              >
                <div className="grade-icon">
                  <BookOpen size={32} strokeWidth={1} />
                </div>
                <h3 className="heading-3">{grade.name}</h3>
                <p className="body-small">{grade.label}</p>
                <button className="btn-icon">
                  Explore
                  <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding featured-products">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="heading-1">Bestselling Books</h2>
              <p className="section-subtitle">Trusted by thousands of families and educators</p>
            </div>
            <button className="btn-secondary" onClick={() => navigate('/shop')}>
              View All Books
              <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-product-showcase">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Pedagogy Benefits */}
      <section className="section-padding pedagogy-section">
        <div className="container">
          <h2 className="heading-1 section-title">Why Think Works</h2>
          <p className="section-subtitle">
            Our unique approach to education that makes learning effective and enjoyable
          </p>
          <div className="pedagogy-grid">
            {pedagogyBenefits.map((benefit, index) => {
              const icons = {
                concept: <Target size={32} strokeWidth={1} />,
                world: <BookOpen size={32} strokeWidth={1} />,
                progress: <TrendingUp size={32} strokeWidth={1} />,
                visual: <Eye size={32} strokeWidth={1} />,
                game: <Gamepad2 size={32} strokeWidth={1} />,
                brain: <Brain size={32} strokeWidth={1} />
              };
              return (
                <div key={index} className="pedagogy-card">
                  <div className="pedagogy-icon">{icons[benefit.icon]}</div>
                  <h3 className="heading-3">{benefit.title}</h3>
                  <p className="body-regular">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding testimonials-section">
        <div className="container">
          <h2 className="heading-1 section-title">What Parents & Educators Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#333333">
                      <path d="M8 0l2.163 5.455L16 6.364l-4 3.818.945 6.364L8 13.455 3.055 16.546l.945-6.364-4-3.818 5.837-.909L8 0z" />
                    </svg>
                  ))}
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <p className="author-name">{testimonial.name}</p>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers Section */}
      <section className="section-padding special-offers-section">
        <div className="container">
          <h2 className="heading-1 section-title">Special Offers</h2>
          <div className="offers-grid">
            <div className="offer-card highlight">
              <div className="offer-badge">Best Deal</div>
              <h3 className="heading-2">Bundle & Save</h3>
              <p className="body-regular">Buy 3 books, get 25% off + FREE shipping</p>
              <div className="offer-code">
                <span className="code-label">Code:</span>
                <code className="discount-code-display">BUNDLE25</code>
              </div>
              <button className="btn-primary" onClick={() => navigate('/shop')}>
                Shop Bundles
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="offer-card">
              <h3 className="heading-3">New Customer?</h3>
              <p className="body-regular">Get 15% off your first order</p>
              <div className="offer-code">
                <code className="discount-code-display">WELCOME15</code>
              </div>
            </div>

            <div className="offer-card">
              <h3 className="heading-3">Free Delivery</h3>
              <p className="body-regular">On all orders above ₹500</p>
              <div className="free-badge">No Code Needed</div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment & Security Section */}
      <section className="section-padding payment-security-section">
        <div className="container">
          <h2 className="heading-1 section-title">Safe & Secure Shopping</h2>
          <div className="payment-security-grid">
            <div className="security-card">
              <div className="security-icon">🔒</div>
              <h3 className="heading-3">Secure Payments</h3>
              <p className="body-small">256-bit SSL encryption for all transactions</p>
            </div>
            <div className="security-card">
              <div className="security-icon">✓</div>
              <h3 className="heading-3">Trusted Gateways</h3>
              <p className="body-small">Razorpay & Stripe certified</p>
            </div>
            <div className="security-card">
              <div className="security-icon">💳</div>
              <h3 className="heading-3">Multiple Options</h3>
              <p className="body-small">Credit/Debit, UPI, Wallets, COD</p>
            </div>
          </div>
          
          <div className="payment-logos">
            <div className="payment-logo-item">Visa</div>
            <div className="payment-logo-item">Mastercard</div>
            <div className="payment-logo-item">RuPay</div>
            <div className="payment-logo-item">UPI</div>
            <div className="payment-logo-item">Paytm</div>
            <div className="payment-logo-item">PhonePe</div>
            <div className="payment-logo-item">Google Pay</div>
            <div className="payment-logo-item">COD</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="hero-medium">Start Your Learning Journey Today</h2>
            <p className="body-large">
              Join thousands of families who trust Think for exceptional educational content
            </p>
            <div className="cta-highlight">
              <span className="cta-discount">Use SCHOOL2025 for 20% OFF</span>
            </div>
            <button className="btn-primary btn-large" onClick={() => navigate('/shop')}>
              Browse All Books
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
