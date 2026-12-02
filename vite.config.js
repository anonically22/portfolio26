import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

const __dirname = dirname(fileURLToPath(import.meta.url));

function cleanRoutesPlugin() {
  return {
    name: 'clean-routes-dev',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/photography' || req.url === '/photography/') {
          req.url = '/photography.html';
        } else if (req.url === '/privacy' || req.url === '/privacy/') {
          req.url = '/privacy.html';
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [tailwindcss(), cleanRoutesPlugin()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        photography: resolve(__dirname, 'photography.html'),
      },
    },
  },
});
