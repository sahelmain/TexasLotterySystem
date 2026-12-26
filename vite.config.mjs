import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const { PORT, PUBLIC_URL } = loadEnv(mode, process.cwd(), ['PORT', 'PUBLIC_URL']);
  return {
    plugins: [react()],
    base: PUBLIC_URL || '/',
    server: { host: 'localhost', port: Number(PORT) || 3000, strictPort: true },
    build: { outDir: 'build' },
    test: { environment: 'happy-dom', setupFiles: ['./src/setupTests.js'] },
  };
});
