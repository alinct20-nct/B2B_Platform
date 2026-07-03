import React from 'react';
import { SuppliersView } from '../features/dashboard/SuppliersView';

export const SuppliersPage: React.FC = () => {
  return (
    <div id="suppliers-page" className="w-full">
      <SuppliersView />
    </div>
  );
};

export default SuppliersPage;
