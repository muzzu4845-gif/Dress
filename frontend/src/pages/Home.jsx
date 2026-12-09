import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import FeaturedProducts from '../components/FeaturedProducts';
import Newsletter from '../components/Newsletter';
import { FiArrowRight } from 'react-icons/fi';
import '../styles/index.css';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />

      <Categories />

      <FeaturedProducts />

      <section className="editorial-banner">
        <div className="editorial-container">
          <div className="editorial-content">
            <h2 className="editorial-title">
              Designed For The <br />
              <em>Modern Minimalist</em>
            </h2>
            <p className="editorial-text">
              We strip away unnecessary ornament to focus solely on silhouette,
              drape, and architectural simplicity. Clothing engineered to transition
              seamlessly from everyday leisure to elevated evenings.
            </p>
            <div className="editorial-buttons">
              <Link to="/shop" className="btn btn-primary">
                Explore The Lookbook <FiArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="editorial-visual">
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=900&auto=format&fit=crop"
              alt="Editorial model in minimal organic cotton essentials"
              className="editorial-image"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default Home;
