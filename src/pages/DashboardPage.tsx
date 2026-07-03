import React from 'react';
import { DashboardView } from '../features/dashboard/DashboardView';

export const DashboardPage: React.FC = () => {
  return (
    <div id="dashboard-page" className="w-full">
      <DashboardView />
    </div>
  );
};

export default DashboardPage;
