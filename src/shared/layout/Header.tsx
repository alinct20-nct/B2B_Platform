import React, { useState } from 'react';
import { 
  Bell, 
  Search, 
  ChevronDown, 
  Building, 
  CreditCard, 
  ShieldCheck, 
  Sparkles,
  Menu,
  X
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCartStore } from '../../app/stores/useCartStore';

export const Header: React.FC = () => {
  const { 
    currentEntity, 
    setCurrentEntity, 
    userName, 
    userRole, 
    searchVal, 
    setSearchVal,
    isMobileSidebarOpen,
    setMobileSidebarOpen 
  } = useAuthStore();
  
  const { availableCredit, totalCreditLimit } = useCartStore();

  const [showCreditDropdown, setShowCreditDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotificationDropdown, setShowNotificationDropdown] = useState(false);

  const entities = [
    'Acme Corp. - US Division',
    'Acme Corp. - EU Division',
    'Acme Corp. - APAC Division'
  ];

  const notifications = [
    { id: 1, text: 'Customs cleared for ORD-24567-A', time: '10 mins ago', type: 'success' },
    { id: 2, text: 'New quote uploaded for RFQ #294', time: '2 hours ago', type: 'info' },
    { id: 3, text: 'Credit limit utilization reached 51%', time: '1 day ago', type: 'warning' }
  ];

  const creditUsed = totalCreditLimit - availableCredit;
  const utilizationPercentage = Math.round((creditUsed / totalCreditLimit) * 100);

  return (
    <header id="app-header" className="bg-slate-900 border-b border-slate-800 h-16 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 shadow-lg gap-3">
      {/* Mobile Drawer Hamburger Button */}
      <button
        id="mobile-sidebar-toggle-btn"
        onClick={() => setMobileSidebarOpen(!isMobileSidebarOpen)}
        className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer shrink-0"
        aria-label="Toggle Sidebar Menu"
      >
        {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Search Input */}
      <div className="flex-1 max-w-md relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          id="global-search-input"
          type="text"
          placeholder="Search orders, products, RFQs, suppliers..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-slate-800 rounded-lg text-sm bg-slate-800/60 text-slate-200 placeholder-slate-400 focus:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-200"
        />
      </div>

      {/* Action Indicators */}
      <div className="flex items-center gap-1.5 md:gap-4 shrink-0">
        <div className="relative shrink-0">
          <label className="hidden sm:block text-[10px] uppercase font-mono tracking-wider text-indigo-400 absolute -top-3.5 left-2 bg-slate-900 px-1 z-10">
            Corporate Entity
          </label>
          <div className="flex items-center border border-slate-800 rounded-lg px-2.5 py-1.5 bg-slate-800/60 hover:bg-slate-800 cursor-pointer transition-colors">
            <Building className="w-3.5 h-3.5 text-slate-400 mr-1.5 shrink-0" />
            <select
              id="entity-selector"
              value={currentEntity}
              onChange={(e) => setCurrentEntity(e.target.value)}
              className="text-xs sm:text-sm font-semibold text-slate-200 bg-transparent focus:outline-none cursor-pointer pr-4 appearance-none max-w-[65px] sm:max-w-none truncate"
              style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2394a3b8'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`, backgroundPosition: 'right center', backgroundSize: '10px', backgroundRepeat: 'no-repeat' }}
            >
              {entities.map((ent) => (
                <option key={ent} value={ent} className="bg-slate-900 text-slate-200">
                  {ent}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Credit Limit Gauge */}
        <div className="relative shrink-0">
          <button
            id="header-credit-dropdown-trigger"
            onClick={() => setShowCreditDropdown(!showCreditDropdown)}
            className="flex items-center gap-1.5 border border-slate-800 rounded-lg px-2.5 py-1.5 bg-slate-800/60 hover:bg-slate-800 transition-all cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <div className="text-left">
              <span className="hidden sm:block text-[10px] text-slate-400 font-mono leading-none">CREDIT LINE</span>
              <span className="text-xs sm:text-sm font-semibold text-slate-200">${availableCredit.toLocaleString()}</span>
            </div>
            <ChevronDown className="w-3 h-3 text-slate-400 ml-0.5 shrink-0" />
          </button>

          {showCreditDropdown && (
            <div id="credit-limit-dropdown-content" className="absolute right-0 mt-2 w-72 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 p-4 z-50">
              <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-3">Enterprise Credit Line</h4>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Available Credit:</span>
                  <span className="font-semibold text-green-400">${availableCredit.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400">Utilized Credit:</span>
                  <span className="font-semibold text-indigo-400">${creditUsed.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm border-t border-slate-800 pt-2 font-semibold">
                  <span className="text-slate-300">Total Approved Limit:</span>
                  <span className="text-slate-100">${totalCreditLimit.toLocaleString()}</span>
                </div>
                <div className="pt-1">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                     <span>Usage Level</span>
                     <span>{utilizationPercentage}% Used</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        utilizationPercentage > 80 ? 'bg-red-500' : utilizationPercentage > 50 ? 'bg-amber-500' : 'bg-indigo-500'
                      }`}
                      style={{ width: `${utilizationPercentage}%` }}
                    />
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed pt-1 flex items-start gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                  Authorized for net 30 corporate transactions by Apex Finance Group.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            id="header-notification-trigger"
            onClick={() => setShowNotificationDropdown(!showNotificationDropdown)}
            className="w-10 h-10 rounded-full bg-slate-800/60 hover:bg-slate-800 border border-slate-800 flex items-center justify-center relative transition-colors"
          >
            <Bell className="w-5 h-5 text-slate-300" />
            <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-slate-900"></span>
          </button>

          {showNotificationDropdown && (
            <div id="notifications-dropdown-content" className="absolute right-0 mt-2 w-80 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-950 flex justify-between items-center">
                <span className="font-semibold text-sm text-slate-200">Operational Alerts</span>
                <span className="text-xs text-indigo-400 cursor-pointer hover:underline">Dismiss all</span>
              </div>
              <div className="divide-y divide-slate-800 max-h-64 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="p-3 hover:bg-slate-800/40 transition-colors flex flex-col gap-0.5">
                    <p className="text-xs text-slate-300 font-medium">{notif.text}</p>
                    <span className="text-[10px] text-slate-400 font-mono">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-8 w-px bg-slate-800"></div>

        {/* Profile Card */}
        <div className="relative shrink-0">
          <button
            id="header-profile-dropdown-trigger"
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-2 text-left focus:outline-none cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80"
              alt="User profile photo"
              referrerPolicy="no-referrer"
              className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-indigo-500/20 object-cover"
            />
            <div className="hidden md:block">
              <span className="text-sm font-semibold text-slate-200 block leading-tight">{userName}</span>
              <span className="text-xs text-indigo-400 font-mono tracking-tight block">{userRole}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          </button>

          {showProfileDropdown && (
            <div id="profile-dropdown-content" className="absolute right-0 mt-2 w-56 bg-slate-900 rounded-xl shadow-2xl border border-slate-800 py-1 overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-800 bg-slate-950">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">Active Session</p>
                <p className="text-sm font-bold text-slate-200 mt-1">{userName}</p>
                <p className="text-xs text-slate-400 font-mono">aliashraf.intercom@gmail.com</p>
              </div>
              <div className="py-1">
                <div className="px-4 py-2 text-xs text-slate-400 font-mono">Simulated Role:</div>
                <div className="px-4 pb-2">
                  <div className="text-xs bg-indigo-500/10 text-indigo-300 px-2 py-1.5 rounded-lg border border-indigo-500/20 flex items-center gap-1.5 font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Procurement Lead</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
