import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import Footer from './components/Footer';
import { categories } from './data/movies';
import './styles/App.css';

/**
 * App Component
 * 
 * Purpose: Main application component that combines all UI elements
 * Structure:
 * - Header: Navigation bar (sticky)
 * - Hero: Featured content banner
 * - MovieRows: Multiple scrollable movie categories
 * - Footer: Bottom page information
 * 
 * This component orchestrates the entire Netflix clone homepage
 */

function App() {
    return (
        <div className="app">
            {/* Sticky Header */}
            <Header />

            {/* Main Content */}
            <main className="app__main">
                {/* Hero Banner */}
                <Hero />

                {/* Movie Categories */}
                <div className="app__rows">
                    {categories.map((category) => (
                        <MovieRow
                            key={category.id}
                            title={category.title}
                            movies={category.movies}
                        />
                    ))}
                </div>
            </main>

            {/* Footer */}
            <Footer />
        </div>
    );
}

export default App;
