import { describe, expect, it } from 'vitest';
import { products } from './get-products';

describe('products', () => {
  it('loads all nine desserts from data.json in order', () => {
    expect(products.map((p) => p.id)).toEqual([
      'waffle',
      'creme-brulee',
      'macaron',
      'tiramisu',
      'baklava',
      'meringue',
      'cake',
      'brownie',
      'panna-cotta',
    ]);
  });

  it('has unique ids', () => {
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  });

  it('resolves every image variant to a bundled asset url', () => {
    for (const { id, images } of products) {
      for (const [variant, url] of Object.entries(images)) {
        expect(url).toContain(`image-${id}-${variant}`);
        expect(url).toMatch(/\.webp$/);
      }
    }
  });

  it('stores prices in cents', () => {
    expect(products.find((p) => p.id === 'waffle')?.priceCents).toBe(650);
    expect(products.find((p) => p.id === 'baklava')?.priceCents).toBe(400);
  });
});
