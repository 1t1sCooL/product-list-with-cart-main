import { CartProvider } from '../../entities/cart';
import { products } from '../../entities/product';
import { DessertsPage } from '../../pages/desserts';
import { SiteFooter } from '../../widgets/site-footer';

export const App = () => (
  <CartProvider>
    <DessertsPage products={products} />
    <SiteFooter />
  </CartProvider>
);
