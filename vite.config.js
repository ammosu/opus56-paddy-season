import { defineConfig } from 'vite';
export default defineConfig({ base: './',
  server: { hmr: false, host: '127.0.0.1', port: 5208, strictPort: true, watch: { ignored: ['**/shots/**', '**/logs/**', '**/guides/**', '**/out/**'] } },
  preview: { host: '127.0.0.1', port: 5209, strictPort: true }, build: { chunkSizeWarningLimit: 3000 } });
