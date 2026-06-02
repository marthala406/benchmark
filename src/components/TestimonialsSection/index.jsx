import React from 'react';
import { Star, Quote } from 'lucide-react';
import './index.css';

const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: "Alex Johnson",
    role: "Computer Science Student",
    text: "The Stanford campus tour exceeded all expectations. Walking around the palm-lined quad and discussing lab research with local guides made me realize where I want to pursue my Master's.",
    rating: 5,
    initials: "AJ",
    gradient: "linear-gradient(135deg, #059669 0%, #0284c7 100%)"
  },
  {
    id: 2,
    name: "Sarah Miller",
    role: "Literature Major",
    text: "Visiting Oxford University felt like walking into history. The tour was perfectly organized, combining visits to the Bodleian Library with a lovely afternoon punt on the River Cherwell.",
    rating: 5,
    initials: "SM",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
  },
  {
    id: 3,
    name: "Hiroshi Sato",
    role: "Engineering Student",
    text: "Nanyang Technological University in Singapore was breathtaking. The futuristic learning hubs and lush tropical garden feel of the campus was inspiring. Highly recommend this tour!",
    rating: 5,
    initials: "HS",
    gradient: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Student Testimonials</span>
          <h2 className="section-title">What Our Travelers Say</h2>
          <p className="section-desc">
            Discover how our academic campus tours have inspired students to achieve their educational and career goals.
          </p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS_DATA.map((t) => (
            <div key={t.id} className="testimonial-card animate-fade-in">
              <div className="card-top">
                <Quote className="quote-icon" size={32} />
                <div className="stars-row">
                  {Array.from({ length: t.rating }, (_, i) => (
                    <Star key={i} className="star-icon-small" fill="currentColor" size={14} />
                  ))}
                </div>
              </div>
              
              <p className="testimonial-text">"{t.text}"</p>
              
              <div className="testimonial-profile">
                <div 
                  className="profile-avatar" 
                  style={{ background: t.gradient }}
                >
                  {t.initials}
                </div>
                <div className="profile-info">
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
