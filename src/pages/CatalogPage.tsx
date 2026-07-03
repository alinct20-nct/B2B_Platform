import React from 'react';
import { CatalogView } from '../features/products/CatalogView';

export const CatalogPage: React.FC = () => {
  return (
    <div id="catalog-page" className="w-full">
      <CatalogView />
    </div>
  );
};

export default CatalogPage;
