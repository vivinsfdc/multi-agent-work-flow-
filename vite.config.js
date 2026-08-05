import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
const repoName = 'multi-agent-work-flow-';
export default defineConfig(({ command }) => ({
    base: command === 'build' ? `/${repoName}/` : '/',
    plugins: [react(), tailwindcss()],
    server: {
        host: '0.0.0.0',
        port: 3000,
    },
}));
