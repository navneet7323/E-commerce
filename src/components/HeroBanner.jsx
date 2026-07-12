import React, { useState, useEffect } from 'react';

export const HeroBanner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&auto=format&fit=crop&q=80',
      title: 'END OF REASON SALE',
      subtitle: 'EORS: 50-80% OFF',
      tagline: 'Biggest Brands. Unbelievable Offers.',
      cta: 'SHOP NOW',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&auto=format&fit=crop&q=80',
      title: 'TRENDING FASHION STYLES',
      subtitle: 'UP TO 60% OFF',
      tagline: 'Elevate your wardrobe with the latest aesthetic edits.',
      cta: 'EXPLORE COLLECTIONS',
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&auto=format&fit=crop&q=80',
      title: 'BOUTIQUE PREMIUM ACCENTS',
      subtitle: 'FLAT 40% OFF',
      tagline: 'Indulge in luxury fabrics and custom designs.',
      cta: 'VIEW EXCLUSIVES',
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="hero-banner-container">
      <div className="carousel-track-wrapper">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
            style={{ backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.65) 30%, rgba(0, 0, 0, 0.25) 100%), url(${slide.image})` }}
          >
            <div className="slide-content">
              <span className="slide-tag">{slide.title}</span>
              <h2 className="slide-title">{slide.subtitle}</h2>
              <p className="slide-desc">{slide.tagline}</p>
              <button 
                className="slide-cta-btn"
                onClick={() => {
                  const productSection = document.getElementById('product-section');
                  if (productSection) {
                    productSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                {slide.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button className="carousel-nav-btn prev" onClick={handlePrev}>&lt;</button>
      <button className="carousel-nav-btn next" onClick={handleNext}>&gt;</button>

      {/* Carousel Indicators */}
      <div className="carousel-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator-dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};
