import { defineConfig } from 'vite';
import { resolve } from 'path';

// Lively Wallpaper carga el HTML desde el disco local, por lo que
// las rutas deben ser relativas (base: './') y todo debe quedar
// bundleado dentro de dist/ sin depender de un servidor.
export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    target: 'es2020',
    sourcemap: false,
  },
  resolve: {
    alias: {
      '@core': resolve(__dirname, 'src/core'),
      '@effects': resolve(__dirname, 'src/effects'),
      '@ui': resolve(__dirname, 'src/ui'),
      '@models': resolve(__dirname, 'src/types'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
});
