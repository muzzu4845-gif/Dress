import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMapPin,
  FiMail
} from 'react-icons/fi';
import { FaPinterestP, FaYoutube } from 'react-icons/fa';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-root">
      <div className="footer-main">
        <div className="footer-container footer-grid">
          <div className="footer-col brand-col">
            <Link to="/" className="footer-brand">
              STYLE<span>HUB</span>
            </Link>
            <p className="brand-bio">
              A contemporary minimalist apparel storefront focused on heavyweight combed organic
              cotton essentials and clean everyday silhouettes.
            </p>

            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="social-link">
                <FiInstagram size={18} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="social-link">
                <FiFacebook size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="social-link">
                <FiTwitter size={18} />
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" className="social-link">
                <FaPinterestP size={18} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="social-link">
                <FaYoutube size={18} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Collections</h4>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">All Collections</Link></li>
              <li><Link to="/shop?category=men">Men's Wardrobe</Link></li>
              <li><Link to="/shop?category=women">Women's Wardrobe</Link></li>
              <li><Link to="/shop?category=t-shirts">Oversized T-Shirts</Link></li>
              <li><Link to="/shop?category=hoodies">Heavyweight Hoodies</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Customer Care</h4>
            <ul className="footer-nav-list">
              <li><Link to="/contact">Contact Support</Link></li>
              <li><Link to="/cart">My Shopping Bag</Link></li>
              <li><Link to="/wishlist">Saved Wishlist</Link></li>
              <li><Link to="/orders">Order History & Tracking</Link></li>
              <li><Link to="/contact#faqs">Shipping & Delivery FAQs</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Studio Info</h4>
            <div className="contact-item">
              <FiMapPin className="contact-icon" size={18} aria-hidden="true" />
              <span>STYLEHUB Demo Storefront · Portfolio Showcase</span>
            </div>
            <div className="contact-item">
              <FiMail className="contact-icon" size={18} aria-hidden="true" />
              <span>demo@stylehub.example</span>
            </div>
            <div className="operating-hours">
              <span>Test checkout enabled (Razorpay Test Mode & COD)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-container bottom-flex">
          <p className="copyright-text">
            © {new Date().getFullYear()} STYLEHUB — Demo Fashion Storefront.
          </p>

          <div className="payment-badges">
            <span className="pay-tag">Demo Mode</span>
            <span className="pay-tag">Razorpay Test</span>
            <span className="pay-tag">UPI</span>
            <span className="pay-tag">Cards</span>
            <span className="pay-tag">Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
