import emptyCartIllustration from '../../../shared/assets/images/illustration-empty-cart.svg';

export const CartEmpty = () => (
  <div class="cart-empty">
    <img class="cart-empty__illustration" src={emptyCartIllustration} width={128} height={128} alt="" />
    <p class="cart-empty__text">Your added items will appear here</p>
  </div>
);
