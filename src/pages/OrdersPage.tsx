import React from 'react';
import { OrdersView } from '../features/reports/OrdersView';

export const OrdersPage: React.FC = () => {
  return (
    <div id="orders-page" className="w-full">
      <OrdersView />
    </div>
  );
};

export default OrdersPage;
