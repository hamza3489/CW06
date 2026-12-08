import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The assignment names the main file App.js (not App.jsx), so tell Vite
// to treat JSX inside .js files under src/ as valid.
export default defineConfig({
  // GitHub Pages serves the app from /cw06/, so built asset paths must start there.
  base: '/CW06/',
  plugins: [react({ include: /\.(js|jsx)$/ })],
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: { '.js': 'jsx' },
    },
  },
});
