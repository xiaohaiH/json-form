import { createVuePlugin } from 'vite-plugin-vue2';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [createVuePlugin({ jsx: true })],
    test: {
        environment: 'jsdom',
    },
});
