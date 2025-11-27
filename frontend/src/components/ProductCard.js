import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div className="product-card" onClick={() => navigate(`/product/${product.id}`)}>
      <div className="product-card-image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-card-image"
        />
        {product.bestseller && (
          <span className="product-badge">Bestseller</span>
        )}
      </div>

      <div className="product-card-content">
        <h3 className="product-card-title">{product.title}</h3>
        
        <div className="product-card-meta">
          <span className="product-meta-item">{product.grade}</span>
          <span className="product-meta-divider">•</span>
          <span className="product-meta-item">{product.subject}</span>
        </div>

        <p className="product-card-description">{product.description}</p>

        <div className="product-card-rating">
          <div className="rating-stars">
            <Star size={14} fill="currentColor" />
            <span>{product.rating}</span>
          </div>
          <span className="rating-count">({product.reviews} reviews)</span>
        </div>

        <div className="product-card-footer">
          <div className="product-price">
            <span className="price-current">₹{product.price}</span>
            <span className="price-original">₹{product.originalPrice}</span>
          </div>
          <button
            className="btn-add-to-cart"
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
