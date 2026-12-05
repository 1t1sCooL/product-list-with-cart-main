import { describe, expect, it } from 'vitest';
import { APP_PLACEHOLDER, injectApp } from './inject-app';

describe('injectApp', () => {
  it('replaces the placeholder inside #root', () => {
    expect(injectApp(`<div id="root">${APP_PLACEHOLDER}</div>`, '<main>x</main>')).toBe(
      '<div id="root"><main>x</main></div>',
    );
  });

  it('does not interpret $ patterns in the rendered html (prices!)', () => {
    expect(injectApp(APP_PLACEHOLDER, "<p>$46.50 $& $' $`</p>")).toBe("<p>$46.50 $& $' $`</p>");
  });

  it('fails loudly when the placeholder is missing', () => {
    expect(() => injectApp('<div id="root"></div>', 'x')).toThrow('not found');
  });
});
