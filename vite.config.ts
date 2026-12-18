import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// The 3D scene is loaded with React.lazy, so three.js / react-three-fiber / drei
// end up in their own on-demand chunk and never block the first paint.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1000,
  },
});
