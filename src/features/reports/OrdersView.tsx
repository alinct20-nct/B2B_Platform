import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  MapPin, 
  Check, 
  Clock, 
  Search, 
  FileSpreadsheet
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCommercialStore } from '../../app/stores/useCommercialStore';

export const OrdersView: React.FC = () => {
  const { currentEntity } = useAuthStore();
  const { orders, rfqs } = useCommercialStore();

  const [filterDate, setFilterDate] = useState('30');
  const [expandedOrder, setExpandedOrder] = useState<string | null>('ORD-24567-A'); // Expanded by default
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggleTrack = (orderId: string) => {
    if (expandedOrder === orderId) {
      setExpandedOrder(null);
    } else {
      setExpandedOrder(orderId);
    }
  };

  const filteredOrders = orders.filter(order => {
    if (searchQuery && !order.id.toLowerCase().includes(searchQuery.toLowerCase()) && !order.items.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  const handleDownloadInvoice = (orderId: string) => {
    alert(`Generating certified PDF tax invoice for ${orderId} under registered corporate profile of ${currentEntity}...`);
  };

  const handleExportReport = () => {
    alert(`Exporting operational procurement report (CSV format) for ${currentEntity} containing ${orders.length} orders and ${rfqs.length} RFQ lines.`);
  };

  return (
    <div id="orders-workspace" className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header section with Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Order History &amp; Logistics Tracking</h2>
          <p className="text-slate-500 text-sm mt-1">Monitor real-time custom clearance, container statuses, and download invoice tax sheets.</p>
        </div>

        <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
          <div className="flex items-center border border-slate-200 rounded-lg px-3 py-1.5 bg-white text-sm">
            <span className="text-slate-400 mr-2 text-xs font-semibold">Filter by Date:</span>
            <select
              id="order-date-filter"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="text-slate-700 font-semibold focus:outline-none cursor-pointer text-xs bg-transparent"
            >
              <option value="30">Last 30 Days</option>
              <option value="90">Last 3 Months</option>
              <option value="180">Last 6 Months</option>
              <option value="365">Last Year</option>
            </select>
          </div>

          <button
            id="export-report-btn"
            onClick={handleExportReport}
            className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Tabs / Subsections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Orders Table (Takes 2 Columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider">Active &amp; Historical Cargo Shipments</h3>
              <div className="relative w-48">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter shipments..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-2 py-1 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table id="shipments-table" className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Order ID</th>
                    <th className="px-6 py-3.5">Date</th>
                    <th className="px-6 py-3.5">Destination Hub</th>
                    <th className="px-6 py-3.5 text-right">Total (USD)</th>
                    <th className="px-6 py-3.5 text-center">Fulfillment Status</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-slate-400">
                        No orders matching search filter.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order, idx) => {
                      const isExpanded = expandedOrder === order.id;
                      
                      let badgeColor = 'bg-slate-50 text-slate-700 border-slate-100';
                      if (order.status === 'In Transit' || order.status === 'Shipped') badgeColor = 'bg-blue-50 text-blue-700 border-blue-100';
                      if (order.status === 'Pending') badgeColor = 'bg-amber-50 text-amber-700 border-amber-100';
                      if (order.status === 'Delivered') badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';

                      return (
                        <React.Fragment key={order.id}>
                          <tr className={`hover:bg-slate-50/40 transition-colors ${isExpanded ? 'bg-slate-50/30' : ''}`}>
                            <td className="px-6 py-4">
                              <span className="font-mono font-bold text-slate-950 block">{idx + 1}. {order.id}</span>
                              <span className="text-[10px] text-slate-400 block mt-0.5 truncate max-w-[120px]" title={order.items}>{order.items}</span>
                            </td>
                            <td className="px-6 py-4 text-slate-500 font-medium whitespace-nowrap">{order.date}</td>
                            <td className="px-6 py-4 text-slate-700 font-semibold">{order.warehouse}</td>
                            <td className="px-6 py-4 text-right font-bold text-slate-950">${order.total.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                            <td className="px-6 py-4 text-center whitespace-nowrap">
                              <span className={`px-3 py-1 rounded-full text-xs font-bold border ${badgeColor}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right whitespace-nowrap">
                              <div className="inline-flex gap-2">
                                <button
                                  id={`download-invoice-${order.id}`}
                                  onClick={() => handleDownloadInvoice(order.id)}
                                  className="border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-xs px-3 py-1.5 rounded-lg bg-white flex items-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Invoice</span>
                                </button>
                                <button
                                  id={`track-logistics-${order.id}`}
                                  onClick={() => handleToggleTrack(order.id)}
                                  className={`font-semibold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 transition-all cursor-pointer ${
                                    isExpanded 
                                      ? 'bg-blue-600 text-white shadow-sm' 
                                      : 'bg-slate-900 text-white hover:bg-slate-800'
                                  }`}
                                  style={order.id === 'ORD-24567-A' ? { outline: '2px solid #ea580c', outlineOffset: '2px' } : {}}
                                >
                                  <MapPin className="w-3.5 h-3.5" />
                                  <span>Track</span>
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Expanded tracker layout */}
                          {isExpanded && (
                            <tr>
                              <td colSpan={6} className="px-8 py-6 bg-slate-50/80 border-t border-b border-slate-200">
                                <div className="space-y-4">
                                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono">
                                    Consolidated Carrier Transit Pipeline • {order.id}
                                  </p>
                                  
                                  <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-8 py-4 px-4 bg-white border border-slate-200/60 rounded-xl shadow-inner overflow-hidden">
                                    
                                    {/* Connection Line background */}
                                    <div className="absolute top-[42px] left-[40px] right-[40px] h-1 bg-slate-200 hidden md:block z-0" />
                                    
                                    {/* Render each tracker step */}
                                    {order.trackingSteps ? (
                                      order.trackingSteps.map((step, sIdx) => {
                                        const isCompleted = step.status === 'completed';
                                        const isCurrent = step.status === 'current';

                                        return (
                                          <div 
                                            key={sIdx} 
                                            className="relative z-10 flex md:flex-col items-center md:items-center gap-4 md:gap-3 flex-1 text-left md:text-center"
                                          >
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                                              isCompleted 
                                                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' 
                                                : isCurrent
                                                ? 'bg-blue-50 text-blue-600 border-2 border-blue-600 animate-pulse'
                                                : 'bg-slate-100 text-slate-400 border border-slate-200'
                                            }`}>
                                              {isCompleted ? (
                                                <Check className="w-5 h-5 font-bold" />
                                              ) : isCurrent ? (
                                                <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
                                              ) : (
                                                <span className="text-xs font-mono font-bold">{sIdx + 1}</span>
                                              )}
                                            </div>

                                            <div className="flex flex-col md:items-center text-left md:text-center">
                                              <span className={`text-xs font-bold leading-tight ${
                                                isCompleted ? 'text-slate-900' : isCurrent ? 'text-blue-600' : 'text-slate-400'
                                              }`}>
                                                {step.title}
                                              </span>
                                              <span className="text-[10px] text-slate-400 font-mono mt-0.5 whitespace-nowrap block">
                                                {step.time}
                                              </span>
                                              <span className="text-[11px] text-slate-500 leading-normal max-w-[150px] mt-1 block font-sans">
                                                {step.description}
                                              </span>
                                            </div>
                                          </div>
                                        );
                                      })
                                    ) : (
                                      // Fallback mock steps for freshly placed orders
                                      [
                                        { title: 'Order Dispatched', time: 'Just now', description: 'Manifest cleared. Dock assigned: ' + order.loadingDock, status: 'current' },
                                        { title: 'In Transit', time: 'Estimated ' + order.estimatedArrival, description: 'Freighter cargo vessel: ' + order.vesselName, status: 'upcoming' },
                                        { title: 'Port of Entry Customs', time: 'Pending', description: 'Audit cleared: ' + order.customsStatus, status: 'upcoming' },
                                        { title: 'Final Hub Delivery', time: 'Pending', description: 'Assigned to ' + order.warehouse, status: 'upcoming' }
                                      ].map((step, sIdx) => {
                                        const isCurrent = step.status === 'current';
                                        return (
                                          <div 
                                            key={sIdx} 
                                            className="relative z-10 flex md:flex-col items-center md:items-center gap-4 md:gap-3 flex-1 text-left md:text-center"
                                          >
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                                              isCurrent
                                                ? 'bg-blue-50 text-blue-600 border-2 border-blue-600 animate-pulse'
                                                : 'bg-slate-100 text-slate-400 border border-slate-200'
                                            }`}>
                                              {isCurrent ? (
                                                <Clock className="w-5 h-5 animate-spin" />
                                              ) : (
                                                <span className="text-xs font-mono font-bold">{sIdx + 1}</span>
                                              )}
                                            </div>

                                            <div className="flex flex-col md:items-center text-left md:text-center">
                                              <span className={`text-xs font-bold leading-tight ${isCurrent ? 'text-blue-600' : 'text-slate-400'}`}>
                                                {step.title}
                                              </span>
                                              <span className="text-[10px] text-slate-400 font-mono mt-0.5 whitespace-nowrap block">
                                                {step.time}
                                              </span>
                                              <span className="text-[11px] text-slate-500 leading-normal max-w-[150px] mt-1 block font-sans">
                                                {step.description}
                                              </span>
                                            </div>
                                          </div>
                                        );
                                      })
                                    )}

                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Sidebar: RFQ / Custom Quotes Logs */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <FileText className="w-4.5 h-4.5 text-blue-600" />
              <span>Pending Custom Quotes (RFQs)</span>
            </h3>

            {rfqs.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs">
                No active custom RFQ inquiries logged yet. Submit a quote proposal in the Bulk Cart workspace.
              </div>
            ) : (
              <div className="space-y-4">
                {rfqs.map((rfq) => (
                  <div key={rfq.id} className="p-4 bg-slate-50 border border-slate-200/60 rounded-xl space-y-2.5 relative hover:bg-slate-100/55 transition-colors">
                    <div className="flex justify-between items-start">
                      <span className="font-mono font-bold text-slate-900 text-xs bg-slate-200 px-2 py-0.5 rounded">
                        {rfq.id}
                      </span>
                      <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded border border-blue-100 font-sans">
                        {rfq.status}
                      </span>
                    </div>
                    
                    <div className="space-y-1 text-xs text-slate-600">
                      <div className="font-medium text-slate-800 line-clamp-1">{rfq.items}</div>
                      <div className="flex justify-between text-[11px] font-mono pt-1">
                        <span>Target Budget:</span>
                        <strong className="text-slate-900">${rfq.targetBudget.toLocaleString()}</strong>
                      </div>
                      <div className="flex justify-between text-[11px] font-mono">
                        <span>Delivery Goal:</span>
                        <strong className="text-slate-900">{rfq.deliveryDate}</strong>
                      </div>
                    </div>

                    {rfq.logisticalNotes && (
                      <p className="text-[10px] text-slate-400 italic border-t border-slate-200/60 pt-2 line-clamp-2">
                        "{rfq.logisticalNotes}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrdersView;
