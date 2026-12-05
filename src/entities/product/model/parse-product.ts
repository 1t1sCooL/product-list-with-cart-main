import { toCents } from '../../../shared/lib/money';
import type { Product, ProductImages, RawProduct } from './types';

export type ImageResolver = (fileName: string) => string;

const IMAGE_FILE = /image-(.+)-thumbnail\.(?:jpg|webp)$/;

export const fileNameOf = (path: string): string => path.slice(path.lastIndexOf('/') + 1);

/** `./assets/images/image-creme-brulee-thumbnail.jpg` → `creme-brulee`. */
export const productIdOf = (raw: RawProduct): string => {
  const match = IMAGE_FILE.exec(fileNameOf(raw.image.thumbnail));
  if (!match) throw new Error(`Unexpected thumbnail path: ${raw.image.thumbnail}`);
  return match[1];
};

const resolveImages = (images: ProductImages, resolve: ImageResolver): ProductImages => ({
  thumbnail: resolve(fileNameOf(images.thumbnail)),
  mobile: resolve(fileNameOf(images.mobile)),
  tablet: resolve(fileNameOf(images.tablet)),
  desktop: resolve(fileNameOf(images.desktop)),
});

export const parseProduct = (raw: RawProduct, resolve: ImageResolver): Product => ({
  id: productIdOf(raw),
  name: raw.name,
  category: raw.category,
  priceCents: toCents(raw.price),
  images: resolveImages(raw.image, resolve),
});

export const parseProducts = (raw: readonly RawProduct[], resolve: ImageResolver): Product[] =>
  raw.map((item) => parseProduct(item, resolve));
