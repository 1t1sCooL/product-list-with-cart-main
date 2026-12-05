import type { ProductImages } from '../model/types';

export type ImagePriority = 'high' | 'auto' | 'lazy';

interface ProductImageProps {
  images: ProductImages;
  priority: ImagePriority;
}

/** Breakpoints mirror `--bp-*` in tokens.css (desktop-first: the first matching source wins). */
export const MOBILE_MEDIA = '(max-width: 40em)';
export const TABLET_MEDIA = '(max-width: 70em)';

export const ProductImage = ({ images, priority }: ProductImageProps) => (
  <picture>
    <source media={MOBILE_MEDIA} srcset={images.mobile} width={654} height={424} />
    <source media={TABLET_MEDIA} srcset={images.tablet} width={427} height={424} />
    <img
      class="product-card__image"
      src={images.desktop}
      width={502}
      height={480}
      alt=""
      decoding="async"
      loading={priority === 'lazy' ? 'lazy' : 'eager'}
      fetchpriority={priority === 'high' ? 'high' : undefined}
    />
  </picture>
);
