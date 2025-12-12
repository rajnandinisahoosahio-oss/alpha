import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite Configuration File
 * 
 * Purpose: Configure Vite build tool for React development
 * - Enables React plugin for JSX transformation and Fast Refresh
 * - Sets development server to port 5173
 * - Configures build output directory
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true, // Automatically open browser on server start
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
