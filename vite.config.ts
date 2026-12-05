import { defineConfig, type UserConfig } from 'vite';

export const CLIENT_JSX = 'hono/jsx/dom';
export const SERVER_JSX = 'hono/jsx';

/**
 * Components import hooks from `hono/jsx/dom`. For the build-time prerender the
 * same tree has to be rendered to a string, so the SSR build swaps the DOM
 * runtime for the universal `hono/jsx` one (same hook and context API).
 */
export const serverRuntime = (): UserConfig => ({
  oxc: { jsx: { runtime: 'automatic', importSource: SERVER_JSX } },
  resolve: { alias: [{ find: /^hono\/jsx\/dom$/, replacement: SERVER_JSX }] },
});

export default defineConfig(({ isSsrBuild }) => ({
  // base: '/ProductListWithCart/',
  ...(isSsrBuild ? serverRuntime() : { oxc: { jsx: { runtime: 'automatic', importSource: CLIENT_JSX } } }),
  build: {
    assetsInlineLimit: 0,
  },
}));
