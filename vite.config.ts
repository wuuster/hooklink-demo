import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative asset paths, so the built site works from any folder (such as GitHub Pages).
export default defineConfig({ base: './', cacheDir: ".vite", plugins: [react()] });
