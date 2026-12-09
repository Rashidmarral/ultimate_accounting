import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development the Laravel API runs on :8000 (php artisan serve)
const proxy = { '/api': 'http://127.0.0.1:8000', '/uploads': 'http://127.0.0.1:8000' };

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
