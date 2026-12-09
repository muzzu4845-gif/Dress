import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingBag, FiStar, FiEye } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import { useShop } from '../context/ShopContext';
import Tilt3DCard from './Tilt3DCard';
import '../styles/ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, formatPrice } = useShop();
  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['M'];
  const [selectedSize, setSelectedSize] = useState(sizes.includes('M') ? 'M' : sizes[0]);

  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  const prodId = product._id || product.id;
  const wishlisted = isInWishlist(prodId);
  const isNewArrival = Boolean(product.isNew || product.isNewItem);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, selectedSize, 1);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Tilt3DCard maxTilt={4.5} className="product-card-tilt-wrap">
      <article className="product-card">
        <div className="product-image-container">
          <Link to={`/product/${prodId}`} className="product-image-link">
            <img
              src={product.image}
              alt={product.name}
              className="product-img"
              loading="lazy"
            />
          </Link>

          <div className="product-badges">
            {discountPercent > 0 && (
              <span className="badge badge-discount">-{discountPercent}%</span>
            )}
            {isNewArrival && (
              <span className="badge badge-new">New</span>
            )}
          </div>

          <button
            type="button"
            className={`wishlist-btn ${wishlisted ? 'active' : ''}`}
            onClick={handleWishlistClick}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            title={wishlisted ? 'Saved in wishlist' : 'Save to wishlist'}
          >
            {wishlisted ? <FaHeart className="heart-icon filled" /> : <FiHeart className="heart-icon" />}
          </button>

          <div className="product-quick-actions">
            <Link to={`/product/${prodId}`} className="quick-view-btn">
              <FiEye size={16} aria-hidden="true" /> View Details
            </Link>
          </div>
        </div>

        <div className="product-content">
          <div className="product-meta">
            <span className="product-category">{(product.category || 'apparel').toUpperCase()}</span>

            <div className="product-rating" title={`${product.rating} stars out of 5`}>
              <FiStar className="star-icon" aria-hidden="true" />
              <span className="rating-value">{product.rating}</span>
              <span className="rating-count">({product.reviewsCount || product.reviews || 0})</span>
            </div>
          </div>

          <h3 className="product-name">
            <Link to={`/product/${prodId}`}>{product.name}</Link>
          </h3>

          <div className="product-pricing">
            <span className="current-price">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="original-price">{formatPrice(product.originalPrice)}</span>
                <span className="savings-badge">Save {formatPrice(product.originalPrice - product.price)}</span>
              </>
            )}
          </div>

          <div className="product-size-row">
            <span className="size-label">Size:</span>
            <div className="size-buttons">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-mini-btn ${selectedSize === size ? 'active' : ''}`}
                  aria-pressed={selectedSize === size}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSize(size);
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="add-to-cart-btn"
            onClick={handleQuickAdd}
          >
            <FiShoppingBag className="cart-btn-icon" aria-hidden="true" />
            <span>Add to Bag ({selectedSize})</span>
          </button>
        </div>
      </article>
    </Tilt3DCard>
  );
};

export default ProductCard;
