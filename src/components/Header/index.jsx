import React, { useState, useEffect } from 'react';
import { Palmtree, Menu, X } from 'lucide-react';
import './index.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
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
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <Palmtree className="logo-icon" />
          <span className="logo-text">TropiStudy</span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <a href="#home" className="nav-link" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</a>
          <a href="#about" className="nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('about'); }}>About</a>
          <a href="#schedule" className="nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('destinations'); }}>Schedule</a>
          <a href="#membership" className="nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('promotions'); }}>Membership</a>
          <a href="#pricing" className="nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('booking'); }}>Pricing</a>
        </nav>

        <div className="desktop-actions">
          <button className="btn btn-primary" onClick={() => handleScrollTo('destinations')}>
            Explore
          </button>
        </div>

        {/* Mobile Nav Button */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <nav className="mobile-nav">
          <a href="#home" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</a>
          <a href="#about" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('about'); }}>About</a>
          <a href="#schedule" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('destinations'); }}>Schedule</a>
          <a href="#membership" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('promotions'); }}>Membership</a>
          <a href="#pricing" className="mobile-nav-link" onClick={(e) => { e.preventDefault(); handleScrollTo('booking'); }}>Pricing</a>
          <button className="btn btn-primary mobile-cta" onClick={() => handleScrollTo('destinations')}>
            Explore
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
