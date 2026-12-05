import { useId } from 'hono/jsx/dom';
import type { Product } from '../../../entities/product';
import { Cart } from '../../../widgets/cart';
import { OrderConfirmation } from '../../../widgets/order-confirmation';
import { ProductList } from '../../../widgets/product-list';
import { useOrderFlow } from '../model/order-flow';
import './desserts-page.css';

interface DessertsPageProps {
  products: readonly Product[];
}

export const DessertsPage = ({ products }: DessertsPageProps) => {
  const titleId = useId();
  const { isConfirmed, headingRef, confirmOrder, startNewOrder } = useOrderFlow<HTMLHeadingElement>();

  return (
    <main class="desserts-page">
      <section class="desserts-page__catalog" aria-labelledby={titleId}>
        <h1 class="desserts-page__title" id={titleId} tabindex={-1} ref={headingRef}>
          Desserts
        </h1>
        <ProductList products={products} />
      </section>
      <Cart onConfirmOrder={confirmOrder} />
      <OrderConfirmation open={isConfirmed} onStartNewOrder={startNewOrder} />
    </main>
  );
};
