// Injects the server-rendered app into dist/index.html, then removes the SSR bundle.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const ssrDir = `${root}dist-ssr`;
const indexPath = `${root}dist/index.html`;

const { renderApp, injectApp } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);

const template = await readFile(indexPath, 'utf8');
await writeFile(indexPath, injectApp(template, await renderApp()));
await rm(ssrDir, { recursive: true, force: true });

console.log('prerendered dist/index.html');
