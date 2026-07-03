import React from 'react';
import { SettingsView } from '../features/notifications/SettingsView';

export const SettingsPage: React.FC = () => {
  return (
    <div id="settings-page" className="w-full">
      <SettingsView />
    </div>
  );
};

export default SettingsPage;
