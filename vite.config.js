import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  server: { host: true },
  preview: { host: true },
  build: {
    rollupOptions: {
      input: {
        main: resolve(projectRoot, 'index.html'),
        archive: resolve(projectRoot, 'archive.html')
      }
    }
  }
});
