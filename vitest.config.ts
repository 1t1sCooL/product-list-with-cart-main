import { defineConfig } from 'vitest/config';
import { CLIENT_JSX, serverRuntime } from './vite.config.ts';

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['src/**/*.unit.ts'],
          environment: 'node',
        },
      },
      {
        oxc: { jsx: { runtime: 'automatic', importSource: CLIENT_JSX } },
        test: {
          name: 'components',
          include: ['src/**/*.spec.tsx'],
          environment: 'happy-dom',
          setupFiles: ['src/shared/testing/setup.ts'],
        },
      },
      {
        ...serverRuntime(),
        test: {
          name: 'prerender',
          include: ['src/**/*.ssr.tsx'],
          environment: 'node',
        },
      },
    ],
  },
});
