import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Migrated from Create React App (react-scripts), which is deprecated.
// - JSX lives in .js files, so tell esbuild/plugin-react to treat .js as JSX.
// - base './' keeps asset URLs relative so the build works on GitHub Pages
//   (project sites are served from a sub-path).
// - Build to ./build so the existing `gh-pages -d build` deploy keeps working.
export default defineConfig({
  base: './',
  plugins: [react({ include: /\.(jsx?|tsx?)$/ })],
  build: {
    outDir: 'build',
  },
  server: {
    port: 3000,
    open: true,
  },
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
