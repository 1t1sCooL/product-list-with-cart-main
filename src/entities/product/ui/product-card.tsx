import type { Child } from 'hono/jsx';
import { cx } from '../../../shared/lib/cx';
import { formatPrice } from '../../../shared/lib/money';
import type { Product } from '../model/types';
import { ProductImage, type ImagePriority } from './product-image';
import './product-card.css';

interface ProductCardProps {
  product: Product;
  selected: boolean;
  /** Cart control rendered over the bottom edge of the photo. */
  action: Child;
  imagePriority?: ImagePriority;
}

export const ProductCard = ({ product, selected, action, imagePriority = 'auto' }: ProductCardProps) => (
  <article class={cx('product-card', selected && 'product-card--selected')}>
    <div class="product-card__media">
      <ProductImage images={product.images} priority={imagePriority} />
    </div>
    <div class="product-card__action">{action}</div>
    <p class="product-card__category">{product.category}</p>
    <h2 class="product-card__name">{product.name}</h2>
    <p class="product-card__price">{formatPrice(product.priceCents)}</p>
  </article>
);
