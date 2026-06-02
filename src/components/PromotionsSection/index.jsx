import React from 'react';
import { Percent, CheckCircle, GraduationCap } from 'lucide-react';
import './index.css';

const PromotionsSection = ({ onApplyPromo }) => {
  const handleClaimDiscount = () => {
    // Notify app state that the student promo code has been applied
    onApplyPromo('STUDENT20');
    
    // Smooth scroll to booking section
    const element = document.getElementById('booking');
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
    <section id="promotions" className="promotions-section">
      <div className="container">
        <div className="promo-banner">
          <div className="promo-visual">
            <div className="promo-card">
              <div className="promo-card-header">
                <GraduationCap className="student-cap-icon" size={32} />
                <span className="student-pass-text">Student Pass</span>
              </div>
              <div className="promo-card-body">
                <div className="promo-badge-large">
                  <span className="percent-val">20%</span>
                  <span className="off-text">OFF</span>
                </div>
                <div className="promo-card-footer">
                  <p>Promo Code:</p>
                  <code>STUDENT20</code>
                </div>
              </div>
            </div>
          </div>

          <div className="promo-content">
            <span className="promo-subtitle">Exclusive Offer</span>
            <h2 className="promo-title">Student Discount Programs</h2>
            <p className="promo-desc">
              Are you currently enrolled in a college or university? We offer a special <strong>20% discount</strong> on all campus tour bookings. Experience your future academic home with an expert guide.
            </p>
            
            <ul className="promo-features-list">
              <li>
                <CheckCircle className="check-icon" size={18} />
                <span>Valid for any high school or university student worldwide.</span>
              </li>
              <li>
                <CheckCircle className="check-icon" size={18} />
                <span>Includes a complimentary 1-on-1 counselor session.</span>
              </li>
              <li>
                <CheckCircle className="check-icon" size={18} />
                <span>Covers accommodation and meals during the weekend tour.</span>
              </li>
            </ul>

            <button 
              className="btn btn-primary promo-btn"
              onClick={handleClaimDiscount}
            >
              Claim 20% Discount <Percent size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionsSection;
