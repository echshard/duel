import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // 상대 경로: 어느 주소(폴더)에 올려도 그대로 동작한다
  base: './',
  plugins: [react()],
  server: { port: 5173, host: true },
});
