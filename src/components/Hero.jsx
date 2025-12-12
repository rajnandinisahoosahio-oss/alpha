import React from 'react';
import { featuredMovie } from '../data/movies';
import '../styles/Hero.css';

/**
 * Hero Component
 * 
 * Purpose: Large featured content banner at the top of the page
 * Features:
 * - Full-width background image with gradient overlay
 * - Featured movie title and description
 * - Play and More Info buttons
 * - Fade-in animation on load
 * - Responsive text sizing
 */

const Hero = () => {
    // Truncate description to a specific length
    const truncateText = (text, maxLength) => {
        if (text.length <= maxLength) return text;
        return text.substr(0, maxLength) + '...';
    };

    return (
        <div
            className="hero"
            style={{
                backgroundImage: `url(${featuredMovie.image})`,
            }}
        >
            {/* Gradient Overlays */}
            <div className="hero__overlay"></div>
            <div className="hero__fade-bottom"></div>

            {/* Content */}
            <div className="hero__content">
                {/* Movie Logo/Title */}
                <h1 className="hero__title">{featuredMovie.logo}</h1>

                {/* Movie Info */}
                <div className="hero__info">
                    <span className="hero__rating">{featuredMovie.rating} ★</span>
                    <span className="hero__year">{featuredMovie.year}</span>
                    <span className="hero__maturity">{featuredMovie.maturity}</span>
                    <span className="hero__seasons">{featuredMovie.seasons}</span>
                </div>

                {/* Description */}
                <p className="hero__description">
                    {truncateText(featuredMovie.description, 200)}
                </p>

                {/* Action Buttons */}
                <div className="hero__buttons">
                    <button className="hero__button hero__button--play">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M8 5v14l11-7z"></path>
                        </svg>
                        Play
                    </button>
                    <button className="hero__button hero__button--info">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="16" x2="12" y2="12"></line>
                            <line x1="12" y1="8" x2="12.01" y2="8"></line>
                        </svg>
                        More Info
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Hero;
