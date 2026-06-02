import React, { useState, useEffect } from 'react';
import { Calendar, User, Mail, Navigation, Award, CheckCircle2, ChevronRight, Check } from 'lucide-react';
import './index.css';

const BookingSection = ({ destinations, selectedDestination, promoCode, onClearPromo }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    destination: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [successStep, setSuccessStep] = useState(1);

  // Sync selected destination from parent state
  useEffect(() => {
    if (selectedDestination) {
      setFormData(prev => ({ ...prev, destination: selectedDestination }));
    }
  }, [selectedDestination]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }

    if (!formData.date) {
      newErrors.date = 'Tour date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate <= today) {
        newErrors.date = 'Tour date must be in the future';
      }
    }

    if (!formData.destination) {
      newErrors.destination = 'Please select a destination';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    // Mock API submission with a staggered progress simulation
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Animate steps of completion
      setTimeout(() => setSuccessStep(2), 1000);
      setTimeout(() => setSuccessStep(3), 2000);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      date: '',
      destination: ''
    });
    setErrors({});
    setSubmitSuccess(false);
    setSuccessStep(1);
    onClearPromo();
  };

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="booking-grid">
          
          {/* Info Side */}
          <div className="booking-info">
            <span className="info-subtitle">Ready to Explore?</span>
            <h2 className="info-title">Book Your Study Tour</h2>
            <p className="info-desc">
              Ready to take the next step towards your academic future? Fill out the registration form. Our tour planning experts will contact you within 24 hours with a custom itinerary.
            </p>

            <div className="booking-steps">
              <div className="step-item">
                <div className="step-num">1</div>
                <div>
                  <h4>Select Campus</h4>
                  <p>Choose from our verified list of elite world-class colleges.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-num">2</div>
                <div>
                  <h4>Enter Traveler Details</h4>
                  <p>Provide contact and scheduling information for coordinates.</p>
                </div>
              </div>
              <div className="step-item">
                <div className="step-num">3</div>
                <div>
                  <h4>Confirm & Secure</h4>
                  <p>Review promo codes, obtain your pass, and prepare to travel.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="booking-card">
            {submitSuccess ? (
              <div className="booking-success-view">
                <div className="success-lottie-container">
                  <div className="success-icon-badge">
                    <CheckCircle2 size={64} className="success-checkmark" />
                  </div>
                </div>
                <h3>Tour Registration Submitted!</h3>
                <p>We are configuring your itinerary. Check your email for further instructions.</p>
                
                <div className="success-milestones">
                  <div className={`milestone ${successStep >= 1 ? 'completed' : ''}`}>
                    <div className="milestone-icon">
                      {successStep > 1 ? <Check size={14} /> : <div className="dot" />}
                    </div>
                    <span>Tour Request Received</span>
                  </div>
                  <div className={`milestone ${successStep >= 2 ? 'completed' : ''}`}>
                    <div className="milestone-icon">
                      {successStep > 2 ? <Check size={14} /> : <div className="dot" />}
                    </div>
                    <span>Student ID Verification</span>
                  </div>
                  <div className={`milestone ${successStep >= 3 ? 'completed' : ''}`}>
                    <div className="milestone-icon">
                      {successStep >= 3 ? <Check size={14} /> : <div className="dot" />}
                    </div>
                    <span>Itinerary Sent to {formData.email}</span>
                  </div>
                </div>

                <div className="summary-details">
                  <div className="summary-row">
                    <span>Traveler:</span>
                    <strong>{formData.name}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Destination:</span>
                    <strong>{formData.destination}</strong>
                  </div>
                  <div className="summary-row">
                    <span>Date:</span>
                    <strong>{formData.date}</strong>
                  </div>
                  {promoCode && (
                    <div className="summary-row promo-applied-row">
                      <span>Promo Applied:</span>
                      <strong>{promoCode} (20% Off)</strong>
                    </div>
                  )}
                </div>

                <button className="btn btn-primary reset-btn" onClick={handleReset}>
                  Book Another Tour
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="booking-form" noValidate>
                <div className="form-header">
                  <h3>Registration Details</h3>
                  <p>Input correct student credentials below.</p>
                </div>

                {/* Promo Code Status Banner */}
                {promoCode === 'STUDENT20' && (
                  <div className="promo-status-banner">
                    <Award className="promo-badge-icon" size={18} />
                    <div className="promo-text-wrap">
                      <span><strong>STUDENT20 Applied!</strong></span>
                      <span className="discount-calc">20% discount active on your study tour package.</span>
                    </div>
                    <button 
                      type="button" 
                      className="promo-remove-btn" 
                      onClick={onClearPromo}
                      title="Remove promo code"
                    >
                      &times;
                    </button>
                  </div>
                )}

                {/* Name field */}
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <div className="input-wrapper">
                    <User className="input-icon" size={18} />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      placeholder="e.g. Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                {/* Email field */}
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <div className="input-wrapper">
                    <Mail className="input-icon" size={18} />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      placeholder="e.g. student@school.edu"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                {/* Date field */}
                <div className="form-group">
                  <label htmlFor="date">Select Tour Date</label>
                  <div className="input-wrapper">
                    <Calendar className="input-icon" size={18} />
                    <input
                      type="date"
                      id="date"
                      name="date"
                      className={`form-input ${errors.date ? 'input-error' : ''}`}
                      value={formData.date}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    />
                  </div>
                  {errors.date && <span className="error-message">{errors.date}</span>}
                </div>

                {/* Destination Select field */}
                <div className="form-group">
                  <label htmlFor="destination">Choose Destination Campus</label>
                  <div className="input-wrapper">
                    <Navigation className="input-icon" size={18} />
                    <select
                      id="destination"
                      name="destination"
                      className={`form-select ${errors.destination ? 'input-error' : ''}`}
                      value={formData.destination}
                      onChange={handleChange}
                      disabled={isSubmitting}
                    >
                      <option value="">-- Choose Campus --</option>
                      {destinations.map((dest) => (
                        <option key={dest.id} value={dest.name}>
                          {dest.name} ({dest.location})
                        </option>
                      ))}
                    </select>
                  </div>
                  {errors.destination && <span className="error-message">{errors.destination}</span>}
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary submit-btn ${isSubmitting ? 'submitting' : ''}`}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Processing Tour...' : 'Book Now'} <ChevronRight size={18} />
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingSection;
