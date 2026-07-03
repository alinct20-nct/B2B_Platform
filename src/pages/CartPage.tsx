import React from 'react';
import { CartView } from '../features/inventory/CartView';

export const CartPage: React.FC = () => {
  return (
    <div id="cart-page" className="w-full">
      <CartView />
    </div>
  );
};

export default CartPage;
