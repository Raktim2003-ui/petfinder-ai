import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// Tailwind CSS v4 Vite plugin for compiling utility classes
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'build',
  },
});

/* === OLD CODE (before Tailwind CSS) ===
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'build',
  },
});
=== END OLD CODE === */