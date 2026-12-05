export const APP_PLACEHOLDER = '<!--app-html-->';

export const injectApp = (template: string, appHtml: string): string => {
  if (!template.includes(APP_PLACEHOLDER)) throw new Error(`${APP_PLACEHOLDER} not found in index.html`);
  return template.replace(APP_PLACEHOLDER, () => appHtml);
};
