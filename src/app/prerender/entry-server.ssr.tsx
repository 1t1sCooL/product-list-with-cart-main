import { describe, expect, it } from 'vitest';
import { renderApp } from './entry-server';

describe('prerender (server hono/jsx runtime)', () => {
  it('renders the initial page to static HTML', async () => {
    const html = await renderApp();
    expect(html).toContain('<main class="desserts-page">');
    expect(html).toMatch(/<h1 class="desserts-page__title"[^>]*>Desserts<\/h1>/);
    expect(html.match(/<article class="product-card">/g)).toHaveLength(9);
    expect(html.match(/aria-label="Add [^"]+ to cart"/g)).toHaveLength(9);
  });

  it('renders the empty cart and the attribution footer', async () => {
    const html = await renderApp();
    expect(html).toMatch(/Your Cart \(<!-- -->0<!-- -->\)|Your Cart \(0\)/);
    expect(html).toContain('Your added items will appear here');
    expect(html).toContain('<footer class="site-footer">');
  });

  it('drops event handlers and refs, keeps the closed dialog empty', async () => {
    const html = await renderApp();
    expect(html).not.toMatch(/\son[a-z]+=/i);
    expect(html).not.toMatch(/\sref=/);
    expect(html).toMatch(/<dialog class="order-confirmation"[^>]*><\/dialog>/);
  });

  it('prioritises the LCP image', async () => {
    const html = await renderApp();
    expect(html.match(/fetchpriority="high"/g)).toHaveLength(1);
    expect(html.match(/loading="lazy"/g)).toHaveLength(6);
  });
});
