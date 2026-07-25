import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// simple vite config, runs on port 5173 by default
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173
  }
});
