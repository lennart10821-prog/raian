import React, { useState, useRef, useEffect } from 'react';
import { MagnetText } from './Magnet';

const ResidencesSection = ({ t, lang }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const trackRef = useRef(null);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex + 1 >= t.residences.items.length) ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            (prevIndex - 1 < 0) ? t.residences.items.length - 1 : prevIndex - 1
        );
    };

    // Calculate transform based on index
    // We want to show 1 full item + part of the next.
    // Let's say item width is 60vw (or similar percentage).
    // We slide by that width + gap.

    return (
        <section className="residences-section section" aria-label="Residences">
            <div className="container">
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
                        style={{
                            '--current-index': currentIndex,
                        }}
                    >
                        {t.residences.items.map((item, index) => (
                            <div className="residences-item" key={index}>
                                <div className="residences-image-container">
                                    <img src={item.image} alt={item.label} className="residences-image" />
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
