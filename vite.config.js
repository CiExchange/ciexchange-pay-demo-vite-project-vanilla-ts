import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: 'index.html',
                checkout: 'checkout.html',
                success: 'success.html',
                failure: 'failure.html',
                demo: 'demo.html'
            },
        },
    },
});
