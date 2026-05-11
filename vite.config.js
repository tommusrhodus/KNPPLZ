import { defineConfig } from 'vite';

// In CI, derive base from the repo slug so the project site at
// https://<owner>.github.io/<repo>/ resolves /assets/ correctly. Locally
// (npm run dev / build / preview) base stays at '/' for direct loading.
const repoBase =
  process.env.GITHUB_ACTIONS && process.env.GITHUB_REPOSITORY
    ? `/${process.env.GITHUB_REPOSITORY.split('/')[1]}/`
    : '/';

export default defineConfig({
  base: repoBase,
  server: {
    host: '127.0.0.1',
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    sourcemap: true,
    chunkSizeWarningLimit: 1500, // phaser itself is ~1MB minified
  },
});
