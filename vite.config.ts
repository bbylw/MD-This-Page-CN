import { defineConfig } from 'vite-plus';

export default defineConfig({
  // The site is served from https://<user>.github.io/MD-This-Page-CN/,
  // so every asset URL has to carry the repository path.
  base: '/MD-This-Page-CN/',
  build: {
    target: 'es2022',
    // Fonts and the product screenshot are content, not tiny icons.
    assetsInlineLimit: 0,
  },
  lint: {
    ignorePatterns: ['dist/**'],
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  fmt: {
    singleQuote: true,
    printWidth: 100,
  },
});
