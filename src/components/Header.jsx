import React, { useState, useEffect } from 'react';
import '../styles/Header.css';

/**
 * Header Component
 * 
 * Purpose: Top navigation bar with Netflix branding and menu
 * Features:
 * - Netflix logo
 * - Navigation menu (Home, TV Shows, Movies, New & Popular, My List)
 * - Search icon and user profile
 * - Sticky header that changes background on scroll
 * - Responsive design with mobile menu
 */

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Add scroll event listener to change header background
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
            <div className="header__container">
                {/* Netflix Logo */}
                <div className="header__left">
                    <h1 className="header__logo">NETFLIX</h1>

                    {/* Desktop Navigation */}
                    <nav className="header__nav">
                        <a href="#home" className="header__nav-link header__nav-link--active">Home</a>
                        <a href="#tvshows" className="header__nav-link">TV Shows</a>
                        <a href="#movies" className="header__nav-link">Movies</a>
                        <a href="#new" className="header__nav-link">New & Popular</a>
                        <a href="#mylist" className="header__nav-link">My List</a>
                    </nav>
                </div>

                {/* Right Side Icons */}
                <div className="header__right">
                    {/* Search Icon */}
                    <button className="header__icon" aria-label="Search">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                    </button>

                    {/* Notifications Icon */}
                    <button className="header__icon" aria-label="Notifications">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                            <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                        </svg>
                    </button>

                    {/* User Profile */}
                    <div className="header__profile">
                        <img
                            src="https://i.pravatar.cc/150?img=68"
                            alt="User Profile"
                            className="header__avatar"
                        />
                        <svg className="header__dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                            <path d="M6 9L1 4h10z"></path>
                        </svg>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="header__mobile-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <nav className="header__mobile-nav">
                    <a href="#home" className="header__mobile-link">Home</a>
                    <a href="#tvshows" className="header__mobile-link">TV Shows</a>
                    <a href="#movies" className="header__mobile-link">Movies</a>
                    <a href="#new" className="header__mobile-link">New & Popular</a>
                    <a href="#mylist" className="header__mobile-link">My List</a>
                </nav>
            )}
        </header>
    );
};

export default Header;
