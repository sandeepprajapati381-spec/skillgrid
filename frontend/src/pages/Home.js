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

      {/* Hero Section - Company */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content-elegant">
            <div className="ink-flow-animation"></div>
            <div className="hero-badge">Educational Excellence</div>
            <h1 className="hero-title-elegant">
              <span className="hero-mathemystic">Mathemystic</span>
              <span className="hero-innovations">Innovations</span>
            </h1>
            <div className="hero-decorative-line"></div>
            <p className="hero-subtitle-elegant">
              Transforming Education Through Innovation
            </p>
            <p className="hero-description">
              We create premium learning solutions that inspire minds and shape futures.
              Excellence in every product, innovation in every approach.
            </p>

            <div className="hero-actions-elegant">
              <button className="btn-primary-elegant" onClick={() => navigate('/shop')}>
                Explore Our Products
                <ArrowRight size={18} />
              </button>
              <button className="btn-secondary-elegant" onClick={() => navigate('/about')}>
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Announcement Banner - Arithmetic Booklets */}
      <section className="announcement-banner">
        <div className="container">
          <div className="announcement-content">
            <div className="announcement-left">
              <span className="announcement-badge">🎉 New Launch</span>
              <h2 className="announcement-title">Our Arithmetic Booklets Are Now Available!</h2>
              <p className="announcement-text">
                Master mathematics with our comprehensive arithmetic workbooks designed for all grade levels.
              </p>
            </div>
            <div className="announcement-right">
              <div className="discount-highlight">
                <span className="discount-percent">20%</span>
                <span className="discount-label">OFF</span>
              </div>
              <button className="btn-announcement" onClick={() => navigate('/shop')}>
                Order Now
                <ArrowRight size={18} />
              </button>
              <p className="offer-validity">Limited time offer - Hurry up!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="section-padding products-showcase-section">
        <div className="container">
          <h2 className="heading-1 section-title">Our Products</h2>
          <p className="section-subtitle">
            Innovative educational solutions designed to make learning engaging and effective
          </p>
          
          <div className="company-products-grid">
            {/* Think Product */}
            <div className="company-product-card featured">
              <div className="product-card-badge">Featured</div>
              <div className="product-card-header">
                <h3 className="product-title-large">
                  Th<span className="product-ink-gradient">ink</span>
                </h3>
                <p className="product-tagline">"Where Thought Becomes Ink"</p>
              </div>
              <div className="product-card-image">
                <img
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop"
                  alt="Think Educational Books"
                />
              </div>
              <div className="product-card-content">
                <p className="product-description">
                  Premium educational workbooks and activity books designed for grades KG to 10. 
                  Concept-first learning with activity-based exercises, gamified content, and progressive skill development.
                </p>
                <div className="product-features-list">
                  <div className="feature-tag">📚 Educational Workbooks</div>
                  <div className="feature-tag">🎯 Grade KG-10</div>
                  <div className="feature-tag">🎮 Gamified Learning</div>
                </div>
              </div>
              <button className="btn-primary btn-full" onClick={() => navigate('/shop')}>
                Explore Think Books
                <ArrowRight size={16} />
              </button>
            </div>

            {/* MYplubo Product */}
            <div className="company-product-card">
              <div className="product-card-header">
                <h3 className="product-title-large">MYplubo</h3>
                <p className="product-tagline">Plug in Build on - Work on</p>
              </div>
              <div className="product-card-image">
                <img
                  src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=600&fit=crop"
                  alt="MYplubo Learning Solutions"
                />
              </div>
              <div className="product-card-content">
                <p className="product-description">
                  Interactive learning platform where students can work on multiple subjects including 
                  Maths, Science, Geography, History, Coding and many more.
                </p>
                <div className="product-features-list">
                  <div className="feature-tag">📐 Maths</div>
                  <div className="feature-tag">🔬 Science</div>
                  <div className="feature-tag">🌍 Geography</div>
                  <div className="feature-tag">📜 History</div>
                  <div className="feature-tag">💻 Coding</div>
                  <div className="feature-tag">➕ Many More</div>
                </div>
              </div>
              <a 
                href="https://www.myplubo.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary btn-full"
              >
                Visit MYplubo
                <ArrowRight size={16} />
              </a>
            </div>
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
