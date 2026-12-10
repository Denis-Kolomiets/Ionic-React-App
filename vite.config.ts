import legacy from '@vitejs/plugin-legacy';
import react from '@vitejs/plugin-react';
import eslint from 'vite-plugin-eslint';
import { defineConfig } from 'vite';

import path from 'node:path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), legacy(), eslint()],
  resolve: {
    alias: {
      '@src': path.resolve(__dirname, './src'),
    },
  },
});
