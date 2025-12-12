import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Application Entry Point
 * 
 * Purpose: Bootstrap the React application
 * - Imports React and ReactDOM for rendering
 * - Creates a root element using React 18's createRoot API
 * - Mounts the App component to the DOM element with id 'root'
 * - StrictMode enables additional development checks and warnings
 */

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
