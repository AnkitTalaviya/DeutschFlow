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
      // The benchmark itself is a script and must never run here — it is slow and
      // network-bound. Its pure helpers are neither, and a bug in the dataset that
      // is ground truth should fail the suite like any other bug.
      'scripts/bench/**/*.{test,spec}.ts',
    ],
  },
});
