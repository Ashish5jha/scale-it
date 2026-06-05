import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Add your integrations and configuration options here
  integrations: [],
  
  // Enable strict mode for TypeScript
  vite: {
    ssr: {
      external: [],
    },
  },
  
  // Build configuration
  build: {
    format: 'directory',
  },
  
  // Dev server configuration
  server: {
    port: 3000,
  },
});
