import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // 상대 경로: 어느 주소(폴더)에 올려도 그대로 동작한다
  base: './',
  plugins: [react()],
  // 극상 CPU의 수 읽기 일꾼(Web Worker)은 모듈 형식으로 묶는다
  worker: { format: 'es' },
  server: { port: 5173, host: true },
});
