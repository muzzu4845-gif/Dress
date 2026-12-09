import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  FiHeart,
  FiShoppingBag,
  FiStar,
  FiTruck,
  FiRefreshCw,
  FiShield,
  FiPlus,
  FiMinus,
  FiChevronRight,
  FiShare2,
  FiCheck,
  FiBox
} from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import Tilt3DCard from '../components/Tilt3DCard';
import { useShop } from '../context/ShopContext';
import '../styles/ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist, formatPrice, showToast } = useShop();

  const product = products.find(
    (p) => String(p._id || p.id) === String(id)
  );

  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [spatial3D, setSpatial3D] = useState(true);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  useEffect(() => {
    if (product) {
      const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['M'];
      setSelectedImage(product.image);
      setSelectedSize(sizes.includes('M') ? 'M' : sizes[0]);
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="section-container product-not-found">
        <h2>Product Not Found</h2>
        <p>The product you are looking for does not exist or has been archived.</p>
        <Link to="/shop" className="btn btn-primary">Return to Shop</Link>
      </div>
    );
  }

  const productId = product._id || product.id;
  const sizes = product.sizes && product.sizes.length > 0 ? product.sizes : ['M'];
  const wishlisted = isInWishlist(productId);
  const discountPercent =
    product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;
  const stockCount = typeof product.stock === 'number' ? product.stock : 25;

  const relatedProducts = products
    .filter(
      (p) =>
        String(p._id || p.id) !== String(productId) &&
        (p.category === product.category || p.gender === product.gender)
    )
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard.');
    }
  };

  return (
    <div className="product-details-page">
      <nav className="section-container breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <Link to="/shop">Shop</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <Link to={`/shop?category=${product.category}`}>{(product.category || 'apparel').toUpperCase()}</Link>
        <FiChevronRight size={14} aria-hidden="true" />
        <span className="current-crumb">{product.name}</span>
      </nav>

      <div className="section-container product-main-wrapper">
        <div className="product-gallery">
          <div className="gallery-thumbnails">
            {(product.images || [product.image]).map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`thumb-btn ${selectedImage === img ? 'active' : ''}`}
                onClick={() => setSelectedImage(img)}
                aria-label={`View angle ${idx + 1}`}
              >
                <img src={img} alt={`${product.name} view ${idx + 1}`} />
              </button>
            ))}
          </div>

          <div className="main-image-stage-col">
            <div className="stage-mode-bar">
              <button
                type="button"
                className={`stage-mode-pill ${spatial3D ? 'active' : ''}`}
                onClick={() => setSpatial3D(!spatial3D)}
                aria-pressed={spatial3D}
              >
                <FiBox size={14} aria-hidden="true" />
                <span>{spatial3D ? '3D Depth View: On' : '3D Depth View: Off'}</span>
              </button>
            </div>

            {spatial3D ? (
              <Tilt3DCard maxTilt={6} className="pdp-3d-tilt">
                <div className="main-image-display">
                  <img
                    src={selectedImage || product.image}
                    alt={product.name}
                    className="featured-display-img"
                  />
                  {discountPercent > 0 && (
                    <span className="details-discount-badge">{discountPercent}% OFF</span>
                  )}
                </div>
              </Tilt3DCard>
            ) : (
              <div className="main-image-display">
                <img
                  src={selectedImage || product.image}
                  alt={product.name}
                  className="featured-display-img"
                />
                {discountPercent > 0 && (
                  <span className="details-discount-badge">{discountPercent}% OFF</span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="product-buy-panel">
          <div className="category-meta-row">
            <span className="product-category-tag">{(product.category || 'apparel').toUpperCase()}</span>
            <button type="button" className="share-btn" onClick={handleShare} title="Share item">
              <FiShare2 size={16} aria-hidden="true" /> Share
            </button>
          </div>

          <h1 className="details-product-title">{product.name}</h1>

          <div className="details-rating-row">
            <div className="stars-pill">
              <FiStar className="star-icon-filled" aria-hidden="true" />
              <strong>{product.rating}</strong>
            </div>
            <span className="review-count-text">({product.reviewsCount || product.reviews || 0} ratings)</span>
            <span className={`stock-status ${stockCount <= 10 ? 'low-stock' : ''}`}>
              {stockCount === 0
                ? 'Out of Stock'
                : stockCount <= 10
                  ? `Low Stock (${stockCount} left)`
                  : 'In Stock'}
            </span>
          </div>

          <div className="details-pricing-card">
            <div className="price-stack">
              <span className="details-price">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="details-orig-price">{formatPrice(product.originalPrice)}</span>
                  <span className="details-savings">
                    You Save {formatPrice(product.originalPrice - product.price)} ({discountPercent}% OFF)
                  </span>
                </>
              )}
            </div>
            <p className="tax-inclusive-note">Inclusive of all taxes</p>
          </div>

          <p className="details-description">{product.description}</p>

          <div className="size-selector-block">
            <div className="size-selector-header">
              <span className="selector-title">Select Size: <strong>{selectedSize}</strong></span>
              <button
                type="button"
                className="size-guide-toggle"
                onClick={() => setShowSizeGuide(!showSizeGuide)}
              >
                {showSizeGuide ? 'Hide Size Guide' : 'Size & Fit Guide'}
              </button>
            </div>
            <div className="size-options-grid">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`size-select-btn ${selectedSize === size ? 'selected' : ''}`}
                  aria-pressed={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>

            {showSizeGuide && (
              <div className="size-guide-box">
                <p>Standard relaxed atelier fit (measurements in inches):</p>
                <div className="size-guide-grid">
                  <span><strong>S:</strong> Chest 38 · Length 27</span>
                  <span><strong>M:</strong> Chest 40 · Length 28</span>
                  <span><strong>L:</strong> Chest 42 · Length 29</span>
                  <span><strong>XL:</strong> Chest 44 · Length 30</span>
                </div>
              </div>
            )}
          </div>

          <div className="purchase-action-row">
            <div className="quantity-picker">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                aria-label="Decrease quantity"
              >
                <FiMinus size={16} />
              </button>
              <span className="quantity-num">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity(Math.min(stockCount || 10, quantity + 1))}
                aria-label="Increase quantity"
              >
                <FiPlus size={16} />
              </button>
            </div>

            <button
              type="button"
              className="btn btn-primary add-to-bag-button"
              onClick={handleAddToCart}
              disabled={stockCount === 0}
            >
              <FiShoppingBag size={20} aria-hidden="true" />
              <span>{stockCount === 0 ? 'Out of Stock' : 'Add to Bag'}</span>
            </button>

            <button
              type="button"
              className={`details-wishlist-toggle ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product)}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              title={wishlisted ? 'Saved in wishlist' : 'Save to wishlist'}
            >
              {wishlisted ? <FaHeart className="filled-heart" size={20} /> : <FiHeart size={20} />}
            </button>
          </div>

          <div className="details-perks-box">
            <div className="perk-row">
              <FiTruck className="perk-icon" aria-hidden="true" />
              <div>
                <strong>Complimentary Express Delivery</strong>
                <span>Free shipping on orders above ₹1,999.</span>
              </div>
            </div>
            <div className="perk-row">
              <FiRefreshCw className="perk-icon" aria-hidden="true" />
              <div>
                <strong>30-Day Easy Exchanges</strong>
                <span>Hassle-free returns with original tags intact.</span>
              </div>
            </div>
            <div className="perk-row">
              <FiShield className="perk-icon" aria-hidden="true" />
              <div>
                <strong>260 GSM Organic Textiles</strong>
                <span>Combed organic cotton and recycled packaging.</span>
              </div>
            </div>
          </div>

          <div className="details-tabs-accordion">
            <div className="accordion-header">
              <h4>Fabric Composition & Care</h4>
            </div>
            <ul className="details-bullet-list">
              {product.details?.map((detail, index) => (
                <li key={index}>
                  <FiCheck className="bullet-check" size={16} aria-hidden="true" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <div className="section-container">
            <div className="section-header">
              <h2 className="section-title">You Might Also Like</h2>
            </div>
            <div className="products-grid">
              {relatedProducts.map((p) => (
                <ProductCard key={p._id || p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="pdp-sticky-mobile-bar">
        <div className="sticky-price-col">
          <span className="sticky-size-tag">Size {selectedSize}</span>
          <strong>{formatPrice(product.price)}</strong>
        </div>
        <button
          type="button"
          className="btn btn-primary sticky-bag-btn"
          onClick={handleAddToCart}
          disabled={stockCount === 0}
        >
          <FiShoppingBag size={18} aria-hidden="true" />
          <span>{stockCount === 0 ? 'Out of Stock' : 'Add to Bag'}</span>
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
