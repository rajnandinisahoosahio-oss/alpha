import React from 'react';
import '../styles/Footer.css';

/**
 * Footer Component
 * 
 * Purpose: Bottom page footer with links and information
 * Features:
 * - Social media icons
 * - Multiple columns of links (Help, Account, Company)
 * - Service code
 * - Copyright information
 * - Responsive grid layout
 */

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer__container">
                {/* Social Media Icons */}
                <div className="footer__social">
                    <a href="#facebook" className="footer__social-link" aria-label="Facebook">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                        </svg>
                    </a>
                    <a href="#instagram" className="footer__social-link" aria-label="Instagram">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                    </a>
                    <a href="#twitter" className="footer__social-link" aria-label="Twitter">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                        </svg>
                    </a>
                    <a href="#youtube" className="footer__social-link" aria-label="YouTube">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#141414"></polygon>
                        </svg>
                    </a>
                </div>

                {/* Footer Links Grid */}
                <div className="footer__links">
                    <div className="footer__column">
                        <a href="#audio" className="footer__link">Audio Description</a>
                        <a href="#investor" className="footer__link">Investor Relations</a>
                        <a href="#legal" className="footer__link">Legal Notices</a>
                    </div>
                    <div className="footer__column">
                        <a href="#help" className="footer__link">Help Center</a>
                        <a href="#jobs" className="footer__link">Jobs</a>
                        <a href="#cookies" className="footer__link">Cookie Preferences</a>
                    </div>
                    <div className="footer__column">
                        <a href="#gift" className="footer__link">Gift Cards</a>
                        <a href="#terms" className="footer__link">Terms of Use</a>
                        <a href="#corporate" className="footer__link">Corporate Information</a>
                    </div>
                    <div className="footer__column">
                        <a href="#media" className="footer__link">Media Center</a>
                        <a href="#privacy" className="footer__link">Privacy</a>
                        <a href="#contact" className="footer__link">Contact Us</a>
                    </div>
                </div>

                {/* Service Code */}
                <div className="footer__service-code">
                    <button className="footer__service-btn">Service Code</button>
                </div>

                {/* Copyright */}
                <div className="footer__copyright">
                    <p>&copy; 1997-2024 Netflix Clone, Inc.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
