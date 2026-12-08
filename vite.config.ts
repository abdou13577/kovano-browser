import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/kovano-browser/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssMinify: true
  }
});
