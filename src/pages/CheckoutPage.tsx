import React from 'react';
import { CheckoutView } from '../features/inventory/CheckoutView';

export const CheckoutPage: React.FC = () => {
  return (
    <div id="checkout-page" className="w-full">
      <CheckoutView />
    </div>
  );
};

export default CheckoutPage;
