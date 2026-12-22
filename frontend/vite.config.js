
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/NEXUS-AI/',
  build: {
    outDir: 'dist',
    assetsDir: 'react-assets',
    emptyOutDir: true
  }
});
