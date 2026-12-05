import { describe, expect, it } from 'vitest';
import { fileNameOf, parseProduct, parseProducts, productIdOf } from './parse-product';
import type { RawProduct } from './types';

const raw: RawProduct = {
  image: {
    thumbnail: './assets/images/image-creme-brulee-thumbnail.jpg',
    mobile: './assets/images/image-creme-brulee-mobile.jpg',
    tablet: './assets/images/image-creme-brulee-tablet.jpg',
    desktop: './assets/images/image-creme-brulee-desktop.jpg',
  },
  name: 'Vanilla Bean Crème Brûlée',
  category: 'Crème Brûlée',
  price: 7,
};

const resolve = (fileName: string) => `/assets/${fileName}`;

describe('fileNameOf', () => {
  it('returns the last path segment', () => {
    expect(fileNameOf('./assets/images/a.jpg')).toBe('a.jpg');
    expect(fileNameOf('a.jpg')).toBe('a.jpg');
  });
});

describe('productIdOf', () => {
  it('derives a stable id from the thumbnail file name', () => {
    expect(productIdOf(raw)).toBe('creme-brulee');
  });

  it('throws on an unexpected thumbnail path', () => {
    expect(() => productIdOf({ ...raw, image: { ...raw.image, thumbnail: 'x.png' } })).toThrow(
      'Unexpected thumbnail path',
    );
  });
});

describe('parseProduct', () => {
  it('maps raw data to a product with cents and resolved images', () => {
    expect(parseProduct(raw, resolve)).toEqual({
      id: 'creme-brulee',
      name: 'Vanilla Bean Crème Brûlée',
      category: 'Crème Brûlée',
      priceCents: 700,
      images: {
        thumbnail: '/assets/image-creme-brulee-thumbnail.jpg',
        mobile: '/assets/image-creme-brulee-mobile.jpg',
        tablet: '/assets/image-creme-brulee-tablet.jpg',
        desktop: '/assets/image-creme-brulee-desktop.jpg',
      },
    });
  });
});

describe('parseProducts', () => {
  it('keeps the source order', () => {
    const waffle = { ...raw, image: { ...raw.image, thumbnail: 'image-waffle-thumbnail.jpg' } };
    expect(parseProducts([waffle, raw], resolve).map((p) => p.id)).toEqual(['waffle', 'creme-brulee']);
  });
});
