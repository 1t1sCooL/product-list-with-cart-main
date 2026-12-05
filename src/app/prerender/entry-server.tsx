import { App } from '../ui/app';

export { injectApp } from './inject-app';

/** Built with the server `hono/jsx` runtime: the same component tree rendered to an HTML string. */
export const renderApp = async (): Promise<string> => String(await (<App />).toString());
