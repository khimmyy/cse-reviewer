import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Front-end unit tests (resources/js/**/*.test.{js,jsx}). Kept apart from vite.config.js so the
// Laravel plugin is not loaded during tests.
export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',
        include: ['resources/js/**/*.test.{js,jsx}'],
    },
});
