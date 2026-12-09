import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiShield, FiTruck, FiRefreshCw } from 'react-icons/fi';
import '../styles/Hero.css';

const Atelier3DStage = lazy(() => import('./Atelier3DStage'));

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Upgrade Your <span className="title-serif">Style</span>
          </h1>

          <p className="hero-subtitle">
            Tailored minimalist aesthetics, heavyweight 260 GSM organic fabrics,
            and modern everyday essentials crafted for a quieter, lasting wardrobe.
          </p>

          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary hero-btn">
              Shop Collection <FiArrowRight className="btn-icon" aria-hidden="true" />
            </Link>
            <Link to="/shop?category=t-shirts" className="btn btn-secondary hero-btn">
              Explore T-Shirts
            </Link>
          </div>

          <div className="hero-trust-bar">
            <div className="trust-item">
              <FiTruck className="trust-icon" aria-hidden="true" />
              <div>
                <strong>Free Delivery</strong>
                <span>On orders above ₹1,999</span>
              </div>
            </div>
            <div className="trust-item">
              <FiRefreshCw className="trust-icon" aria-hidden="true" />
              <div>
                <strong>30-Day Exchanges</strong>
                <span>Hassle-free returns</span>
              </div>
            </div>
            <div className="trust-item">
              <FiShield className="trust-icon" aria-hidden="true" />
              <div>
                <strong>Combed Organic</strong>
                <span>260 GSM textile grade</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <Suspense
            fallback={
              <div className="atelier-3d-stage">
                <div className="stage-fallback-frame">
                  <img
                    src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=900&auto=format&fit=crop"
                    alt="STYLEHUB minimalist organic apparel showcase"
                    className="stage-fallback-img"
                  />
                </div>
              </div>
            }
          >
            <Atelier3DStage />
          </Suspense>
        </div>
      </div>
    </section>
  );
};

export default Hero;
