import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  TrendingUp, 
  Clock, 
  CheckCircle, 
  Truck, 
  Sparkles,
  RefreshCw,
  ShoppingBag
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCartStore } from '../../app/stores/useCartStore';

export const DashboardView: React.FC = () => {
  const { currentEntity, setActiveScreen } = useAuthStore();
  const { availableCredit, totalCreditLimit, reorderAll } = useCartStore();
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  const handleReorderClick = () => {
    reorderAll();
    alert('Dynamic Quick Re-order successful! 10x Server Racks, 5x Pallets of Paper, and 10x Corporate Laptops have been compiled and added to your Bulk Cart.');
    setActiveScreen('catalog');
  };

  // Spending chart data points
  const months = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
  const currentYearData = [100000, 180000, 100000, 210000, 140000, 175000];
  const lastYearData = [140000, 110000, 180000, 120000, 195000, 140000];

  const mapY = (value: number) => {
    const minVal = 0;
    const maxVal = 250000;
    const minY = 180;
    const maxY = 20;
    return minY - ((value - minVal) / (maxVal - minVal)) * (minY - maxY);
  };

  const mapX = (index: number) => {
    const startX = 100;
    const endX = 660;
    return startX + (index * (endX - startX)) / 5;
  };

  const buildPath = (data: number[]) => {
    return data.map((val, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(idx)} ${mapY(val)}`).join(' ');
  };

  const currentYearPath = buildPath(currentYearData);
  const lastYearPath = buildPath(lastYearData);

  const creditUsed = totalCreditLimit - availableCredit;
  const creditPct = Math.round((creditUsed / totalCreditLimit) * 100);

  return (
    <div id="dashboard-workspace" className="p-8 space-y-8 max-w-7xl mx-auto">
      {/* Dynamic welcome notification bar */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            Welcome back, Sarah Jenkins <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
          </h2>
          <p className="text-blue-100 text-sm mt-1">
            Enterprise Wholesale Portal is active. Under {currentEntity}, you have access to Tier-1 pricing catalogs and Net 30 terms.
          </p>
        </div>
        <button
          id="hero-go-catalog-btn"
          onClick={() => setActiveScreen('catalog')}
          className="bg-white text-blue-600 hover:bg-blue-50 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-sm transition-all flex items-center gap-2 cursor-pointer shrink-0 animate-pulse"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Browse Wholesalers Catalog</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Active Bulk Orders */}
        <div id="metric-card-active-orders" className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-sm font-medium text-slate-500">Active Bulk Orders</span>
              <h3 className="text-4xl font-extrabold text-slate-900 mt-2 font-sans">14</h3>
            </div>
            <span className="bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-0.5">
              <ArrowUpRight className="w-3.5 h-3.5" />
              <span>+12%</span>
            </span>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-500">
            <span>Total Value: <strong className="text-slate-800 font-semibold">$256,400</strong></span>
            <span className="text-emerald-600 font-medium">vs last month</span>
          </div>
        </div>

        {/* Card 2: Available Credit Line */}
        <div id="metric-card-credit-line" className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-sm font-medium text-slate-500">Available Credit Line</span>
              <h3 className="text-4xl font-extrabold text-slate-900 mt-2 font-sans">
                ${availableCredit.toLocaleString()}
              </h3>
            </div>
            <span className="text-slate-400 font-mono text-xs font-bold bg-slate-50 px-2 py-1 rounded">
              {creditPct}% Used
            </span>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-2">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-500" 
                style={{ width: `${creditPct}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>Total Credit Limit: <strong>${totalCreditLimit.toLocaleString()}</strong></span>
              <span>Net-30 Terms</span>
            </div>
          </div>
        </div>

        {/* Card 3: Pending RFQs */}
        <div id="metric-card-pending-rfqs" className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-sm font-medium text-slate-500">Pending RFQs</span>
              <h3 className="text-4xl font-extrabold text-slate-900 mt-2 font-sans">6</h3>
            </div>
            <span className="bg-amber-50 text-amber-700 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
              <span>Pending Review</span>
            </span>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex justify-between text-xs text-slate-500">
            <span>Avg Response Time: <strong className="text-slate-800 font-semibold">48h</strong></span>
            <span className="text-amber-600 font-medium font-semibold">2 Awaiting Approval</span>
          </div>
        </div>
      </div>

      {/* Quick Re-order section */}
      <div id="dashboard-reorder-section" className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Quick Re-order</h3>
            <p className="text-slate-400 text-xs mt-1">Based on procurement frequency from the last 3 months.</p>
          </div>
          <button
            id="dashboard-reorder-all-btn"
            onClick={handleReorderClick}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-sm shadow-blue-600/10 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reorder All Items</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table id="reorder-table" className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Order ID</th>
                <th className="px-6 py-3.5">Date</th>
                <th className="px-6 py-3.5">Items Purchased</th>
                <th className="px-6 py-3.5 text-right">Amount</th>
                <th className="px-6 py-3.5 text-center">Fulfillment Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono font-semibold text-slate-900">ORD-78901</td>
                <td className="px-6 py-4">Oct 24, 2025</td>
                <td className="px-6 py-4 font-medium text-slate-700">500x Office Chairs, 120x Desks</td>
                <td className="px-6 py-4 text-right font-bold text-slate-900">$58,500.00</td>
                <td className="px-6 py-4 text-center">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>Delivered</span>
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono font-semibold text-slate-900">ORD-78899</td>
                <td className="px-6 py-4">Oct 15, 2025</td>
                <td className="px-6 py-4 font-medium text-slate-700">200x Laptops, 200x Monitors</td>
                <td className="px-6 py-4 text-right font-bold text-slate-900">$184,000.00</td>
                <td className="px-6 py-4 text-center">
                  <span className="bg-blue-50 text-blue-700 border border-blue-100 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
                    <Truck className="w-3 h-3 text-blue-500 shrink-0" />
                    <span>Shipped</span>
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono font-semibold text-slate-900">ORD-78895</td>
                <td className="px-6 py-4">Oct 09, 2025</td>
                <td className="px-6 py-4 font-medium text-slate-700">1000x Printer Paper, 500x Toner</td>
                <td className="px-6 py-4 text-right font-bold text-slate-900">$9,250.00</td>
                <td className="px-6 py-4 text-center">
                  <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span>Delivered</span>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Spending Trends Chart */}
      <div id="spending-trends-card" className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h3 className="font-bold text-slate-900 text-lg">Monthly Corporate Spending Trends</h3>
            <p className="text-slate-400 text-xs mt-1">Comparing expenditures of Current Fiscal Year with Last Year.</p>
          </div>
          {/* Legend */}
          <div className="flex items-center gap-6 text-xs font-medium text-slate-500">
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 bg-blue-600 inline-block rounded-full"></span>
              <span>Current Spending</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3.5 h-0.5 bg-slate-300 inline-block rounded-full"></span>
              <span>Last Fiscal Year</span>
            </div>
          </div>
        </div>

        {/* Custom SVG Dual Line Chart */}
        <div className="relative overflow-visible">
          <svg 
            id="svg-spending-chart" 
            viewBox="0 0 760 220" 
            className="w-full overflow-visible"
          >
            {/* Grid Lines */}
            <line x1="80" y1="20" x2="680" y2="20" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="80" y1="60" x2="680" y2="60" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="80" y1="100" x2="680" y2="100" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="80" y1="140" x2="680" y2="140" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="80" y1="180" x2="680" y2="180" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />

            {/* Y Axis Labels */}
            <text x="70" y="24" textAnchor="end" className="text-[10px] font-mono fill-slate-400 font-medium">$250k</text>
            <text x="70" y="64" textAnchor="end" className="text-[10px] font-mono fill-slate-400 font-medium">$200k</text>
            <text x="70" y="104" textAnchor="end" className="text-[10px] font-mono fill-slate-400 font-medium">$150k</text>
            <text x="70" y="144" textAnchor="end" className="text-[10px] font-mono fill-slate-400 font-medium">$100k</text>
            <text x="70" y="184" textAnchor="end" className="text-[10px] font-mono fill-slate-400 font-medium">$0k</text>

            {/* Fill Under Current Year Curve (Gradient) */}
            <defs>
              <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`${currentYearPath} L ${mapX(5)} 180 L ${mapX(0)} 180 Z`}
              fill="url(#spendGradient)"
            />

            {/* Last Year Line Path */}
            <path
              d={lastYearPath}
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="transition-all duration-300"
            />

            {/* Current Year Line Path */}
            <path
              d={currentYearPath}
              fill="none"
              stroke="#2563eb"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="transition-all duration-300"
            />

            {/* Data nodes for Last Year */}
            {lastYearData.map((val, idx) => (
              <circle
                key={`last-node-${idx}`}
                cx={mapX(idx)}
                cy={mapY(val)}
                r="3"
                className="fill-white stroke-slate-300"
                strokeWidth="1.5"
              />
            ))}

            {/* Interactive Data nodes for Current Year */}
            {currentYearData.map((val, idx) => {
              const isAug = idx === 3; // August node highlighted
              const isHovered = hoveredPoint === idx;
              return (
                <g 
                  key={`curr-node-${idx}`}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredPoint(idx)}
                  onMouseLeave={() => setHoveredPoint(null)}
                >
                  {(isHovered || isAug) && (
                    <circle
                      cx={mapX(idx)}
                      cy={mapY(val)}
                      r={isHovered ? '10' : '8'}
                      className="fill-blue-500/20 stroke-none"
                    />
                  )}
                  <circle
                    cx={mapX(idx)}
                    cy={mapY(val)}
                    r={isHovered ? '5' : '4'}
                    className="fill-blue-600 stroke-white"
                    strokeWidth={isHovered ? '2.5' : '2'}
                  />
                </g>
              );
            })}

            {/* X Axis Labels */}
            {months.map((month, idx) => (
              <text
                key={`month-${idx}`}
                x={mapX(idx)}
                y="204"
                textAnchor="middle"
                className="text-xs font-semibold fill-slate-500"
              >
                {month}
              </text>
            ))}
          </svg>

          {/* Interactive Tooltip Card Overlay */}
          {hoveredPoint !== null && (
            <div 
              className="absolute bg-slate-900 text-white rounded-lg px-3 py-2 text-xs shadow-xl pointer-events-none border border-slate-700 z-30"
              style={{
                left: `${(mapX(hoveredPoint) / 760) * 100}%`,
                top: `${(mapY(currentYearData[hoveredPoint]) / 220) * 100 - 30}%`,
                transform: 'translate(-50%, -100%)',
              }}
            >
              <p className="font-bold border-b border-slate-700 pb-1 mb-1 font-mono uppercase tracking-wider text-slate-300">
                {months[hoveredPoint]} Spending
              </p>
              <div className="space-y-0.5">
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Current Yr:</span>
                  <span className="font-extrabold text-blue-400">${currentYearData[hoveredPoint].toLocaleString()}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Last Yr:</span>
                  <span className="font-extrabold text-slate-300">${lastYearData[hoveredPoint].toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {/* Prompt banner detailing August Highlight */}
          <div className="absolute right-12 bottom-20 bg-blue-50/90 border border-blue-100 rounded-lg p-2.5 max-w-xs text-[11px] text-slate-600 shadow-sm hidden md:flex items-start gap-2">
            <TrendingUp className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-slate-800">Peak Spending Highlight</p>
              <p>August reached <strong>$210,000</strong> representing wholesale IT hardware provisioning of 200 units.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
