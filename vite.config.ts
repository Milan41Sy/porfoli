import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative base ensures the production build in dist/ is 100% static and portable
  // across root domains, subpaths (e.g. GitHub Pages), and static file hosts.
  base: './',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) {
            return 'three-core';
          }
          if (id.includes('node_modules/gsap/')) {
            return 'gsap-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
