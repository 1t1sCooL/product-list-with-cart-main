import rawProducts from './products.json';
import { fileNameOf, parseProducts } from '../model/parse-product';
import type { Product } from '../model/types';

const imageUrls = import.meta.glob<string>('../../../shared/assets/images/products/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

const urlByFileName = new Map(Object.entries(imageUrls).map(([path, url]) => [fileNameOf(path), url]));

const resolveImage = (fileName: string): string => {
  const url = urlByFileName.get(fileName);
  if (!url) throw new Error(`Missing product image: ${fileName}`);
  return url;
};

export const products: readonly Product[] = parseProducts(rawProducts, resolveImage);
