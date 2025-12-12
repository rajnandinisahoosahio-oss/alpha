import React, { useRef, useState } from 'react';
import '../styles/MovieRow.css';

/**
 * MovieRow Component
 * 
 * Purpose: Horizontal scrollable row of movie cards
 * Features:
 * - Category title
 * - Horizontally scrollable movie cards
 * - Hover effects with scale animation
 * - Movie details on hover
 * - Scroll buttons for navigation
 * - Lazy loading for images
 * 
 * Props:
 * - title: Category title (string)
 * - movies: Array of movie objects
 */

const MovieRow = ({ title, movies }) => {
    const rowRef = useRef(null);
    const [hoveredMovie, setHoveredMovie] = useState(null);

    // Scroll the row left or right
    const scroll = (direction) => {
        if (rowRef.current) {
            const scrollAmount = direction === 'left' ? -400 : 400;
            rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="movie-row">
            <h2 className="movie-row__title">{title}</h2>

            <div className="movie-row__container">
                {/* Left Scroll Button */}
                <button
                    className="movie-row__scroll-btn movie-row__scroll-btn--left"
                    onClick={() => scroll('left')}
                    aria-label="Scroll left"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path>
                    </svg>
                </button>

                {/* Movie Cards */}
                <div className="movie-row__posters" ref={rowRef}>
                    {movies.map((movie) => (
                        <div
                            key={movie.id}
                            className="movie-row__poster"
                            onMouseEnter={() => setHoveredMovie(movie.id)}
                            onMouseLeave={() => setHoveredMovie(null)}
                        >
                            <img
                                src={movie.image}
                                alt={movie.title}
                                className="movie-row__poster-image"
                                loading="lazy"
                            />

                            {/* Hover Overlay */}
                            {hoveredMovie === movie.id && (
                                <div className="movie-row__poster-overlay">
                                    <h3 className="movie-row__poster-title">{movie.title}</h3>
                                    <div className="movie-row__poster-info">
                                        <span className="movie-row__poster-rating">★ {movie.rating}</span>
                                    </div>
                                    <p className="movie-row__poster-description">
                                        {movie.description.substring(0, 100)}...
                                    </p>
                                    <div className="movie-row__poster-buttons">
                                        <button className="movie-row__poster-btn movie-row__poster-btn--play">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M8 5v14l11-7z"></path>
                                            </svg>
                                        </button>
                                        <button className="movie-row__poster-btn movie-row__poster-btn--add">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                            </svg>
                                        </button>
                                        <button className="movie-row__poster-btn movie-row__poster-btn--info">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M9 18l6-6-6-6"></path>
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Right Scroll Button */}
                <button
                    className="movie-row__scroll-btn movie-row__scroll-btn--right"
                    onClick={() => scroll('right')}
                    aria-label="Scroll right"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path>
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default MovieRow;
