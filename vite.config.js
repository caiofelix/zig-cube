import { defineConfig } from 'vite';
import htmlMinifier from 'vite-plugin-html-minifier';

// O cubo é publicado em caiofelix.com/cube/ — base garante que os
// assets gerados resolvam dentro desse caminho.
export default defineConfig({
  base: '/cube/',
  plugins: [
    htmlMinifier({
      minify: {
        collapseWhitespace: true,
        conservativeCollapse: true,
        removeComments: true,
        removeRedundantAttributes: true,
        removeScriptTypeAttributes: true,
        removeStyleLinkTypeAttributes: true,
        useShortDoctype: true,
        minifyCSS: true,
        minifyJS: true,
      },
    }),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    minify: 'esbuild',
    cssMinify: 'esbuild',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three';
        },
      },
    },
  },
  server: { port: 5173, strictPort: false },
});
