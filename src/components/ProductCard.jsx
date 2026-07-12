import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export const ProductCard = ({ product }) => {
  const { addToCart, setIsCartOpen } = useContext(AppContext);

  // Helper to format ratings
  const formatRatingCount = (count) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'k';
    }
    return count;
  };

  const handleAddClick = (e) => {
    e.stopPropagation(); // prevent card click events if we add details modal later
    addToCart(product);
    // Optionally open cart drawer automatically to show feedback, or keep it open.
    // Let's open it to show the item has been added!
    setIsCartOpen(true);
  };

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="product-img"
          loading="lazy"
        />
        {/* Rating Badge */}
        <div className="product-rating-badge">
          <span>{product.rating.rate}</span>
          <span className="star-icon">★</span>
          <span className="rating-divider">|</span>
          <span>{formatRatingCount(product.rating.count)}</span>
        </div>

        {/* Hover Slide-up Button */}
        <div className="hover-actions-overlay">
          <button className="add-to-bag-hover-btn" onClick={handleAddClick}>
            🛒 ADD TO BAG
          </button>
        </div>
      </div>

      <div className="product-details">
        <h3 className="product-brand">{product.title}</h3>
        <p className="product-desc" title={product.description}>
          {product.description}
        </p>
        <div className="product-pricing">
          <span className="current-price">Rs. {product.price}</span>
          <span className="original-price">Rs. {product.originalPrice}</span>
          <span className="discount-tag">({product.discountPercentage}% OFF)</span>
        </div>
      </div>
    </div>
  );
};
