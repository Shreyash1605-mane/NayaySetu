import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  const env = loadEnv(mode, (process as any).cwd(), '');
  // Support either API_KEY or GEMINI_API_KEY in .env.local for the Gemini narration.
  const apiKey = env.API_KEY || env.GEMINI_API_KEY || '';
  return {
    plugins: [react()],
    define: {
      // Polyfill process.env.API_KEY for the browser build
      'process.env.API_KEY': JSON.stringify(apiKey)
    }
  };
});