import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    globals: true,
    include: [
      'src/**/*.{test,spec}.{ts,tsx}',
      // The backend has no runner of its own; its pure-logic units (model routing,
      // request building) are worth covering and need no DB or network.
      'backend/src/**/*.{test,spec}.ts',
    ],
  },
});
