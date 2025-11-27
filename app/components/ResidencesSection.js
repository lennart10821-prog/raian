import React, { useState, useRef, useEffect } from 'react';
import { MagnetText } from './Magnet';

const ResidencesSection = ({ t, lang }) => {
    // Duplicate items for infinite scroll effect
    const items = t.residences.items;
    const extendedItems = [...items, ...items, ...items]; // Triple the items for smooth looping

    // Start in the middle set of items
    const [currentIndex, setCurrentIndex] = useState(items.length);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const trackRef = useRef(null);

    const handleTransitionEnd = () => {
        setIsTransitioning(false);
        // If we've reached the end (start of 3rd set), jump back to start of 2nd set
        if (currentIndex >= items.length * 2) {
            setCurrentIndex(currentIndex - items.length);
        }
        // If we've reached the start (end of 1st set), jump forward to end of 2nd set
        if (currentIndex < items.length) {
            setCurrentIndex(currentIndex + items.length);
        }
    };

    const nextSlide = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => prev + 1);
    };

    const prevSlide = () => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => prev - 1);
    };

    return (
        <section className="residences-section section" aria-label="Residences">
            <div className="page-container">
                <div className="residences-header">
                    <div className="residences-header-left">
                        <MagnetText as="h2" className="residences-title">
                            {t.residences.heading}
                        </MagnetText>
                        <p className="residences-sub">
                            {t.residences.sub}
                        </p>
                        <a href="#availability" className="residences-cta">
                            {t.residences.cta}
                        </a>
                    </div>
                    <div className="residences-header-right">
                        <button className="residences-arrow prev" aria-label="Previous" onClick={prevSlide}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M19 12H5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 19L5 12L12 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button className="residences-arrow next" aria-label="Next" onClick={nextSlide}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M5 12H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M12 5L19 12L12 19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="residences-carousel-wrapper">
                    <div
                        className="residences-track"
                        ref={trackRef}
                        onTransitionEnd={handleTransitionEnd}
                        style={{
                            transform: `translateX(calc(-${currentIndex * (100 / 2)}% - ${currentIndex * 20}px))`,
                            transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'none',
                            display: 'flex',
                            gap: '20px'
                        }}
                    >
                        {extendedItems.map((item, index) => (
                            <div
                                className="residences-item"
                                key={index}
                                style={{
                                    flex: '0 0 calc(100% / 2)',
                                    minWidth: '300px'
                                }}
                            >
                                <div className="residences-image-container">
                                    <img
                                        src={item.image}
                                        alt={item.label}
                                        className="residences-image"
                                        onError={(e) => {
                                            e.target.src = "/interior/interior.jpg"; // Fallback image
                                        }}
                                    />
                                </div>
                                <div className="residences-content">
                                    <span className="residences-label">{item.label}</span>
                                    <p className="residences-description">{item.description}</p>
                                    <a href="#" className="residences-link">{item.link}</a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ResidencesSection;
