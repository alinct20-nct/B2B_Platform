import React from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  FileText, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut,
  Hexagon
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCartStore } from '../../app/stores/useCartStore';

export const Sidebar: React.FC = () => {
  const { activeScreen, setActiveScreen, logout, isMobileSidebarOpen, setMobileSidebarOpen } = useAuthStore();
  const { cart } = useCartStore();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'catalog', label: 'Bulk Catalog', icon: ShoppingBag, badge: cartCount > 0 ? cartCount : undefined },
    { id: 'orders', label: 'Bulk Orders', icon: FileText },
    { id: 'suppliers', label: 'Suppliers', icon: Users },
    { id: 'settings', label: 'Settings & Profile', icon: Settings }
  ];

  const displayActiveScreen = activeScreen === 'checkout' || activeScreen === 'cart' ? 'catalog' : activeScreen;

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full w-full">
      <div className="p-6 flex flex-col gap-8">
        {/* Brand Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Hexagon className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-wider block leading-none text-white">NEXUS</span>
            <span className="text-xs text-indigo-400 font-mono tracking-widest block uppercase">GLOBAL</span>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="flex flex-col gap-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = displayActiveScreen === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-nav-${item.id}`}
                onClick={() => setActiveScreen(item.id)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group cursor-pointer ${
                  isActive 
                    ? 'bg-slate-800 text-white border border-slate-700/50' 
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-indigo-400' : 'text-slate-400 group-hover:text-white'
                  }`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold leading-none ${
                    isActive ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-indigo-400 border border-slate-700/60'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sourcing utilization widget */}
      <div className="px-6 mb-2">
        <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-xl">
          <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">Sourcing Limit</p>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mb-2">
            <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '51%' }}></div>
          </div>
          <p className="text-[11px] text-slate-400">51% Credit line utilization</p>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="p-4 border-t border-slate-800 flex flex-col gap-1">
        <button 
          id="sidebar-nav-support"
          onClick={() => alert('Accessing premium corporate enterprise support. Please email aliashraf.intercom@gmail.com')}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-slate-800/60 hover:text-white transition-colors duration-200 cursor-pointer"
        >
          <HelpCircle className="w-5 h-5 text-slate-400 shrink-0" />
          <span>Support Desk</span>
        </button>
        <button 
          id="sidebar-nav-logout"
          onClick={logout}
          className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors duration-200 cursor-pointer"
        >
          <LogOut className="w-5 h-5 text-red-400 shrink-0" />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Layout (hidden on viewport < lg) */}
      <aside id="app-sidebar" className="hidden lg:flex w-64 bg-slate-900 text-slate-200 flex-col justify-between border-r border-slate-800 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer Overlay (displayed on viewport < lg when toggled) */}
      {isMobileSidebarOpen && (
        <div id="mobile-sidebar-backdrop" className="fixed inset-0 bg-slate-950/60 z-50 lg:hidden flex justify-start">
          {/* Backdrop Click Area */}
          <div className="absolute inset-0" onClick={() => setMobileSidebarOpen(false)} />
          
          {/* Menu Drawer Container */}
          <aside className="relative w-64 h-full bg-slate-900 text-slate-200 flex flex-col justify-between border-r border-slate-800 shadow-2xl z-50 animate-slide-in">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
