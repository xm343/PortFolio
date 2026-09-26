import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Ensures assets load cleanly on GitHub Pages repository subpaths
  server: {
    host: true, // Listens on 0.0.0.0 so it is accessible via localhost and local IP
    port: 5173,
  },
});
