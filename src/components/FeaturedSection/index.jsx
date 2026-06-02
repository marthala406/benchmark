import React from 'react';
import { ArrowRight, Star, Globe, Shield } from 'lucide-react';
import './index.css';

const FeaturedSection = () => {
  const handleScrollToDestinations = () => {
    const element = document.getElementById('destinations');
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="about" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content animate-fade-in">
          <div className="badge-wrapper">
            <span className="hero-badge">Special Summer Tours</span>
          </div>
          <h1 className="hero-title">
            Explore the World's Best <span className="highlight">Tropical Campuses</span> & Study Tours
          </h1>
          <p className="hero-description">
            Discover historic universities situated in breathtaking locations. Experience premier education, lush surroundings, and diverse cultures. Our tailored itineraries combine academic research tours with tropical leisure.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary glow-btn" onClick={handleScrollToDestinations}>
              Explore Destinations <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" onClick={handleScrollToDestinations}>
              See More
            </button>
          </div>
          
          <div className="hero-features">
            <div className="feature-item">
              <Globe className="feature-icon" />
              <div>
                <h4>Global Tours</h4>
                <p>8 Ivy-League campuses</p>
              </div>
            </div>
            <div className="feature-item">
              <Shield className="feature-icon" />
              <div>
                <h4>Verified Safety</h4>
                <p>24/7 student support</p>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual animate-slide-in">
          <div className="main-image-wrapper">
            <img 
              src="/tropical_hero_bg.png" 
              alt="Tropical Beach Campus Resort" 
              className="hero-main-image"
            />
            <div className="floating-card rating-card">
              <div className="star-rating">
                <Star className="star-icon" fill="currentColor" />
                <Star className="star-icon" fill="currentColor" />
                <Star className="star-icon" fill="currentColor" />
                <Star className="star-icon" fill="currentColor" />
                <Star className="star-icon" fill="currentColor" />
              </div>
              <p className="rating-text">4.8/5 (1.2k Reviews)</p>
            </div>
            <div className="floating-card info-card">
              <div className="info-badge">Exclusive</div>
              <h4>Study Tours</h4>
              <p>Top-rated Universities</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
