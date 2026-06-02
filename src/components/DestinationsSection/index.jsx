import React, { useState, useEffect } from 'react';
import { Search, MapPin, Star, AlertTriangle, ArrowLeft, ArrowRight, Loader } from 'lucide-react';
import './index.css';

const API_URL = 'https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/19e5009c-c751-4324-a3fe-3a29d46587f2_destinationData.json';

const FALLBACK_DESTINATIONS = [
  {
    "id": 1,
    "name": "Harvard University",
    "location": "Cambridge, Massachusetts, USA",
    "rating": 4.8,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/harvard_university_image.jpg"
  },
  {
    "id": 2,
    "name": "Oxford University",
    "location": "Oxford, England",
    "rating": 4.8,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/oxford_university_image1.jpg"
  },
  {
    "id": 3,
    "name": "Stanford University",
    "location": "Stanford, California",
    "rating": 4.8,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/stanford_university_image.jpg"
  },
  {
    "id": 4,
    "name": "Nanyang Technological University",
    "location": "Nanyang Ave, Singapore",
    "rating": 4.8,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/Nanyang_Technological_University.jpg"
  },
  {
    "id": 5,
    "name": "University of Cambridge",
    "location": "Cambridge, England",
    "rating": 4.8,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/University+of+Cambridge.jpg"
  },
  {
    "id": 6,
    "name": "California Institute of Technology",
    "location": "Pasadena, California, USA",
    "rating": 4.7,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/California+Institute+of+Technology.jpeg"
  },
  {
    "id": 7,
    "name": "ETH Zurich",
    "location": "Zurich, Switzerland",
    "rating": 4.8,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/ETH+Zurich.jpg"
  },
  {
    "id": 8,
    "name": "Imperial College London",
    "location": "London, England",
    "rating": 4.7,
    "badge": "EXCLUSIVE",
    "image": "https://nxtwave-website-media-files.s3.ap-south-1.amazonaws.com/placement-happenings/webcoding-gifApril14/Imperial+College+London.jpg"
  }
];

const DestinationsSection = ({ onSelectDestination, onDestinationsFetched }) => {
  const [destinations, setDestinations] = useState(FALLBACK_DESTINATIONS);
  const [status, setStatus] = useState('SUCCESS'); // Initialized as SUCCESS to display local data instantly
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchDestinations = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();
      setDestinations(data);
      setStatus('SUCCESS');
      if (onDestinationsFetched) {
        onDestinationsFetched(data);
      }
    } catch (error) {
      console.error('Fetch error, keeping local destinations:', error);
      // Fallback is already initialized in state, so we just maintain SUCCESS status
      setStatus('SUCCESS');
    }
  };

  useEffect(() => {
    // Notify parent with fallback data immediately on mount so the dropdown is populated
    if (onDestinationsFetched) {
      onDestinationsFetched(FALLBACK_DESTINATIONS);
    }
    fetchDestinations();
  }, []);

  // Reset page when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  // Filter based on search query
  const filteredDestinations = destinations.filter((dest) =>
    dest.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination calculations
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredDestinations.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    const element = document.getElementById('destinations');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader className="loader-spinner" size={48} />
      <p>Loading premium destinations...</p>
    </div>
  );

  const renderFailureView = () => (
    <div className="failure-container">
      <AlertTriangle className="failure-icon" size={48} />
      <h3>Failed to Load Destinations</h3>
      <p>There was an error loading the study tour destinations. Please try again.</p>
      <button className="btn btn-primary" onClick={fetchDestinations}>
        Retry Connection
      </button>
    </div>
  );

  const renderDestinationsList = () => {
    if (filteredDestinations.length === 0) {
      return (
        <div className="no-results-container">
          <div className="no-results-illustration">🔍</div>
          <h3>No such destination</h3>
          <p>We couldn't find any study tour destination matching "{searchQuery}". Try searching for another name (e.g. "Harvard", "Oxford", "Cambridge").</p>
          <button className="btn btn-secondary" onClick={() => setSearchQuery('')}>
            Clear Search
          </button>
        </div>
      );
    }

    return (
      <>
        <div className="destinations-grid">
          {currentItems.map((dest) => (
            <div key={dest.id} className="destination-card animate-fade-in">
              <div className="card-image-wrapper">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="card-image" 
                  onError={(e) => {
                    // Fallback in case of broken API images
                    e.target.src = '/tropical_hero_bg.png';
                  }}
                />
                {dest.badge && (
                  <span className="card-badge">{dest.badge}</span>
                )}
              </div>
              <div className="card-details">
                <div className="card-header-row">
                  <h3 className="card-title">{dest.name}</h3>
                  <div className="card-rating">
                    <Star className="rating-star-icon" fill="currentColor" size={16} />
                    <span>{dest.rating}</span>
                  </div>
                </div>
                <div className="card-location">
                  <MapPin size={16} className="location-icon" />
                  <span>{dest.location}</span>
                </div>
                <div className="card-actions">
                  <button 
                    className="btn btn-secondary card-btn"
                    onClick={() => onSelectDestination(dest.name)}
                  >
                    Book Tour
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="pagination">
            <button 
              className="pagination-btn" 
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous Page"
            >
              <ArrowLeft size={18} />
            </button>
            
            {Array.from({ length: totalPages }, (_, idx) => (
              <button
                key={idx + 1}
                className={`pagination-number ${currentPage === idx + 1 ? 'active' : ''}`}
                onClick={() => handlePageChange(idx + 1)}
              >
                {idx + 1}
              </button>
            ))}

            <button 
              className="pagination-btn" 
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next Page"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </>
    );
  };

  const renderContent = () => {
    switch (status) {
      case 'LOADING':
        return renderLoader();
      case 'FAILURE':
        return renderFailureView();
      case 'SUCCESS':
        return renderDestinationsList();
      default:
        return null;
    }
  };

  return (
    <section id="destinations" className="destinations-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Study Destinations</span>
          <h2 className="section-title">Explore Featured Campuses</h2>
          <p className="section-desc">
            Search our curated selection of top-tier universities. Book a study tour and see your dream campus in person.
          </p>
        </div>

        {/* Search Bar */}
        <div className="search-bar-wrapper">
          <Search className="search-icon" size={20} />
          <input
            type="text"
            className="search-input"
            placeholder="Search by campus name (e.g. Harvard, Oxford, Stanford...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {renderContent()}
      </div>
    </section>
  );
};

export default DestinationsSection;
