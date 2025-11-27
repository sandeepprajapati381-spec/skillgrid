import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, Check } from 'lucide-react';
import { products } from '../mock';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container section-padding">
        <div className="empty-state">
          <p className="body-large">Product not found</p>
          <button className="btn-primary" onClick={() => navigate('/shop')}>
            Browse All Books
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const relatedProducts = products
    .filter(p => p.id !== product.id && (p.grade === product.grade || p.subject === product.subject))
    .slice(0, 3);

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Back Button */}
        <button className="back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Product Details */}
        <div className="product-detail-grid">
          {/* Product Image */}
          <div className="product-image-section">
            <img
              src={product.image}
              alt={product.title}
              className="product-detail-image"
            />
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            {product.bestseller && (
              <span className="product-badge">Bestseller</span>
            )}
            <h1 className="heading-1">{product.title}</h1>

            <div className="product-meta-tags">
              <span className="meta-tag">{product.grade}</span>
              <span className="meta-tag">{product.subject}</span>
            </div>

            <div className="product-rating-detail">
              <div className="rating-stars">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
                <span className="rating-value">{product.rating}</span>
              </div>
              <span className="rating-count">({product.reviews} reviews)</span>
            </div>

            <p className="product-long-description">{product.longDescription}</p>

            <div className="product-features">
              <h3 className="heading-3">Key Features</h3>
              <ul className="features-list">
                {product.features.map((feature, index) => (
                  <li key={index}>
                    <Check size={16} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="product-price-section">
              <div className="price-detail">
                <span className="price-current-large">₹{product.price}</span>
                <span className="price-original-large">₹{product.originalPrice}</span>
                <span className="price-discount">
                  Save ₹{product.originalPrice - product.price}
                </span>
              </div>
            </div>

            <div className="product-actions">
              <div className="quantity-selector">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="quantity-btn"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="quantity-value">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="quantity-btn"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              <button
                className="btn-primary btn-add-large"
                onClick={handleAddToCart}
              >
                {addedToCart ? (
                  <>
                    <Check size={16} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Add to Cart
                  </>
                )}
              </button>
            </div>

            <div className="stock-status">
              {product.inStock ? (
                <span className="in-stock">
                  <Check size={14} />
                  In Stock - Ships within 2-3 days
                </span>
              ) : (
                <span className="out-of-stock">Currently Out of Stock</span>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="section-padding related-products">
            <h2 className="heading-1">You May Also Like</h2>
            <div className="related-grid">
              {relatedProducts.map(relProduct => (
                <div
                  key={relProduct.id}
                  className="related-product-card"
                  onClick={() => navigate(`/product/${relProduct.id}`)}
                >
                  <img src={relProduct.image} alt={relProduct.title} />
                  <h4 className="body-regular">{relProduct.title}</h4>
                  <p className="price-current">₹{relProduct.price}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
