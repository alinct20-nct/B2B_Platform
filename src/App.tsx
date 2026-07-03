import React from 'react';
import { Sidebar } from './shared/layout/Sidebar';
import { Header } from './shared/layout/Header';
import { AuthView } from './features/auth/AuthView';
import { useAuthStore } from './app/stores/useAuthStore';
import { useCartStore } from './app/stores/useCartStore';

// Page Wrappers
import { DashboardPage } from './pages/DashboardPage';
import { CatalogPage } from './pages/CatalogPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const { isLoggedIn, activeScreen, setActiveScreen, currentEntity } = useAuthStore();
  const { cart } = useCartStore();

  // Render proper screen view based on state
  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return <DashboardPage />;
      case 'catalog':
        return <CatalogPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'orders':
        return <OrdersPage />;
      case 'suppliers':
        return <SuppliersPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  // Render Auth screen if not logged in
  if (!isLoggedIn) {
    return <AuthView userEmail="aliashraf.intercom@gmail.com" />;
  }

  return (
    <div id="portal-root-layout" className="flex bg-slate-50 min-h-screen text-slate-800 antialiased font-sans">
      {/* Sidebar Rail Menu */}
      <Sidebar />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* Top Header */}
        <Header />

        {/* Global Cart notification banner if items are in the bulk cart and user is in the catalog */}
        {cart.length > 0 && activeScreen === 'catalog' && (
          <div className="bg-blue-50 border-b border-blue-200 py-3.5 px-8 flex justify-between items-center shadow-inner">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
              <p className="text-xs text-blue-800 font-semibold">
                You have active wholesale cargo compiled in your <strong className="text-blue-950">Bulk Cart ({cart.length} item lines)</strong>.
              </p>
            </div>
            <button
              id="global-cart-review-btn"
              onClick={() => setActiveScreen('cart')}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] px-3.5 py-1.5 rounded-lg transition-all cursor-pointer shadow-sm shadow-blue-500/15"
            >
              Open Bulk Cart Summary
            </button>
          </div>
        )}

        {/* Dynamic view screen */}
        <main className="flex-grow pb-16">
          {renderActiveScreen()}
        </main>
      </div>
    </div>
  );
}
