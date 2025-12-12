# Netflix Clone - Frontend Only

A fully responsive Netflix-style homepage built with **React**, **Vite**, and **Bun** runtime. This project demonstrates modern web development practices with a focus on UI/UX design, animations, and responsive layouts.

![Netflix Clone](https://img.shields.io/badge/React-18.2.0-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.0-purple) ![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Project](#running-the-project)
- [Build for Production](#build-for-production)
- [Design Decisions](#design-decisions)
- [Component Details](#component-details)
- [Best Practices](#best-practices)

## ✨ Features

### Core Features
- **Responsive Design**: Fully responsive across desktop, tablet, and mobile devices
- **Sticky Header**: Navigation bar with scroll-based opacity transition
- **Hero Banner**: Large featured content section with gradient overlays
- **Horizontal Scrolling**: Smooth scrollable movie rows with multiple categories
- **Hover Effects**: Interactive movie cards with scale animations and details overlay
- **Modern UI**: Netflix-inspired color scheme and typography
- **Lazy Loading**: Optimized image loading for better performance
- **Mobile Menu**: Responsive navigation for smaller screens

### Interactive Elements
- Play and Info buttons on hero banner
- Movie card hover effects with detailed information
- Scroll navigation buttons for movie rows
- Social media links in footer
- Dropdown profile menu

## 🛠️ Tech Stack

- **Runtime**: Bun (can also use Node.js/npm)
- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0.0
- **Styling**: Vanilla CSS with CSS Variables
- **Fonts**: Google Fonts (Bebas Neue, Roboto)
- **Images**: Unsplash placeholder images

## 📁 Project Structure

```
netflix-clone/
├── public/
│   └── index.html              # HTML entry point with SEO meta tags
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation bar with sticky behavior
│   │   ├── Hero.jsx            # Featured content banner
│   │   ├── MovieRow.jsx        # Horizontal scrollable movie row
│   │   └── Footer.jsx          # Footer with links and social media
│   ├── styles/
│   │   ├── App.css             # Global styles and CSS variables
│   │   ├── Header.css          # Header component styles
│   │   ├── Hero.css            # Hero component styles
│   │   ├── MovieRow.css        # MovieRow component styles
│   │   └── Footer.css          # Footer component styles
│   ├── data/
│   │   └── movies.js           # Mock movie data (6 categories, 36 movies)
│   ├── App.jsx                 # Main application component
│   └── main.jsx                # React entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
└── README.md                   # This file
```

## 🚀 Installation

### Prerequisites
- **Bun** (recommended) or **Node.js** (v16+)

### Install Bun (if not already installed)
```bash
# Windows (PowerShell)
powershell -c "irm bun.sh/install.ps1|iex"

# macOS/Linux
curl -fsSL https://bun.sh/install | bash
```

### Install Dependencies

**Using Bun:**
```bash
cd netflixclone
bun install
```

**Using npm:**
```bash
cd netflixclone
npm install
```

## 💻 Running the Project

### Development Server

**Using Bun:**
```bash
bun run dev
```

**Using npm:**
```bash
npm run dev
```

The application will be available at: **http://localhost:5173**

The development server includes:
- Hot Module Replacement (HMR)
- Fast refresh for React components
- Automatic browser opening

## 🏗️ Build for Production

**Using Bun:**
```bash
bun run build
```

**Using npm:**
```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

**Using Bun:**
```bash
bun run preview
```

**Using npm:**
```bash
npm run preview
```

## 🎨 Design Decisions

### Color Scheme
The project uses Netflix's official color palette:
- **Primary Black**: `#141414` - Main background
- **Netflix Red**: `#E50914` - Brand color for logo and accents
- **Dark Gray**: `#1a1a1a` - Secondary backgrounds
- **Gray**: `#808080` - Text and borders
- **Light Gray**: `#b3b3b3` - Hover states
- **White**: `#ffffff` - Primary text

### Typography
- **Bebas Neue**: Used for large titles and logo (bold, condensed)
- **Roboto**: Used for body text and UI elements (clean, readable)

### Layout Approach
1. **Mobile-First**: Responsive design starts with mobile and scales up
2. **CSS Grid**: Used for footer link layout
3. **Flexbox**: Used for component alignment and navigation
4. **CSS Variables**: Centralized design tokens for consistency
5. **Smooth Animations**: Transitions for hover effects and scrolling

### Performance Optimizations
- Lazy loading for images (`loading="lazy"`)
- CSS-only animations (no JavaScript animation libraries)
- Optimized scroll behavior with `scroll-behavior: smooth`
- Minimal re-renders with React hooks

## 📦 Component Details

### 1. Header Component (`Header.jsx`)
**Purpose**: Top navigation bar with Netflix branding

**Features**:
- Sticky positioning with scroll-based background transition
- Desktop navigation menu (Home, TV Shows, Movies, etc.)
- Search and notification icons
- User profile with dropdown indicator
- Mobile hamburger menu

**Key Code**:
```javascript
useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY > 50);
  };
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

### 2. Hero Component (`Hero.jsx`)
**Purpose**: Large featured content banner

**Features**:
- Full-width background image
- Gradient overlays for text readability
- Movie title, rating, year, and description
- Play and More Info buttons
- Responsive text sizing

**Design Pattern**: Uses absolute positioning for overlays with z-index layering

### 3. MovieRow Component (`MovieRow.jsx`)
**Purpose**: Horizontal scrollable movie category

**Features**:
- Category title
- Smooth horizontal scrolling
- Hover effects with scale animation
- Movie details overlay on hover
- Left/right scroll buttons
- Lazy-loaded images

**Key Code**:
```javascript
const scroll = (direction) => {
  const scrollAmount = direction === 'left' ? -400 : 400;
  rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
};
```

### 4. Footer Component (`Footer.jsx`)
**Purpose**: Bottom page information

**Features**:
- Social media icon links (Facebook, Instagram, Twitter, YouTube)
- Multi-column link grid (4 columns on desktop)
- Service code button
- Copyright information
- Responsive grid layout

### 5. App Component (`App.jsx`)
**Purpose**: Main application orchestrator

**Structure**:
- Combines all components
- Maps through movie categories
- Manages overall layout

## 🎯 Best Practices Implemented

### Code Organization
✅ Component-based architecture  
✅ Separation of concerns (components, styles, data)  
✅ Reusable components with props  
✅ Consistent naming conventions  

### Performance
✅ Lazy loading for images  
✅ CSS-only animations  
✅ Optimized scroll behavior  
✅ Minimal JavaScript bundle size  

### Accessibility
✅ Semantic HTML elements  
✅ ARIA labels for icon buttons  
✅ Keyboard navigation support  
✅ Alt text for images  

### Responsive Design
✅ Mobile-first approach  
✅ Breakpoints: 480px, 768px, 1024px  
✅ Flexible grid and flexbox layouts  
✅ Responsive typography  

### SEO
✅ Proper meta tags  
✅ Semantic HTML structure  
✅ Descriptive title and description  
✅ Optimized heading hierarchy  

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 480px) { }

/* Tablet */
@media (max-width: 768px) { }

/* Desktop */
@media (max-width: 1024px) { }
```

## 🎬 Mock Data

The project includes 6 movie categories with 36 total movies:
1. **Trending Now** (6 movies)
2. **Action & Adventure** (6 movies)
3. **Comedy** (6 movies)
4. **Horror & Thriller** (6 movies)
5. **Romance** (6 movies)
6. **Documentaries** (6 movies)

Each movie object contains:
- `id`: Unique identifier
- `title`: Movie title
- `image`: Poster image URL (Unsplash)
- `description`: Movie synopsis
- `rating`: IMDb-style rating

## 🔧 Configuration Files

### `vite.config.js`
- React plugin configuration
- Dev server port: 5173
- Auto-open browser on start
- Source maps for debugging

### `package.json`
- Scripts: `dev`, `build`, `preview`
- Dependencies: React, ReactDOM
- Dev dependencies: Vite, React types

## 📝 License

This project is created for educational purposes. Netflix and its logo are trademarks of Netflix, Inc.

## 🤝 Contributing

This is a learning project. Feel free to fork and modify for your own educational purposes.

## 📧 Contact

For questions or feedback, please open an issue in the repository.

---

**Built with ❤️ using React and Vite**
