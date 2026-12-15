import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 850,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three-vendor';
          }
          if (id.includes('gsap') || id.includes('lucide-react')) {
            return 'motion-vendor';
          }
          if (id.includes('react-dom') || id.includes('react')) {
            return 'react-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
