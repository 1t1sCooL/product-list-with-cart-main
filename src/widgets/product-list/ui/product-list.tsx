import { useCart } from '../../../entities/cart';
import { ProductCard, type Product } from '../../../entities/product';
import { AddToCart } from '../../../features/add-to-cart';
import { imagePriorityAt } from '../model/image-priority';
import './product-list.css';

interface ProductListProps {
  products: readonly Product[];
}

export const ProductList = ({ products }: ProductListProps) => {
  const cart = useCart();

  return (
    <ul class="product-list" role="list">
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard
            product={product}
            selected={cart.quantityOf(product.id) > 0}
            action={<AddToCart product={product} />}
            imagePriority={imagePriorityAt(index)}
          />
        </li>
      ))}
    </ul>
  );
};
