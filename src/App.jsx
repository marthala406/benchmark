import React, { useState } from 'react';
import Header from './components/Header';
import FeaturedSection from './components/FeaturedSection';
import DestinationsSection from './components/DestinationsSection';
import PromotionsSection from './components/PromotionsSection';
import TestimonialsSection from './components/TestimonialsSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [destinationsList, setDestinationsList] = useState([]);
  const [selectedDestination, setSelectedDestination] = useState('');
  const [promoCode, setPromoCode] = useState('');

  const handleDestinationsFetched = (data) => {
    setDestinationsList(data);
  };

  const handleSelectDestination = (destName) => {
    setSelectedDestination(destName);
    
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

  const handleApplyPromo = (code) => {
    setPromoCode(code);
  };

  const handleClearPromo = () => {
    setPromoCode('');
  };

  return (
    <>
      <Header />
      <main style={{ flexGrow: 1 }}>
        <FeaturedSection />
        <DestinationsSection 
          onSelectDestination={handleSelectDestination}
          onDestinationsFetched={handleDestinationsFetched}
        />
        <PromotionsSection 
          onApplyPromo={handleApplyPromo}
        />
        <TestimonialsSection />
        <BookingSection 
          destinations={destinationsList}
          selectedDestination={selectedDestination}
          promoCode={promoCode}
          onClearPromo={handleClearPromo}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
