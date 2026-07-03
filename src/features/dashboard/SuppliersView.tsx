import React, { useState } from 'react';
import { 
  TrendingUp, 
  Plus, 
  ShieldAlert, 
  Star, 
  X,
  FileBadge
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCommercialStore } from '../../app/stores/useCommercialStore';
import { Supplier } from '../../shared/types';

export const SuppliersView: React.FC = () => {
  const { currentEntity } = useAuthStore();
  const { suppliers, addSupplier } = useCommercialStore();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showScorecardModal, setShowScorecardModal] = useState<Supplier | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [riskLevel, setRiskLevel] = useState<'Low' | 'Medium' | 'High'>('Low');
  const [leadTime, setLeadTime] = useState('10 Days');
  const [perfScore, setPerfScore] = useState(90);
  const [stars, setStars] = useState(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert('Please fill out the Supplier Name.');
      return;
    }
    addSupplier({
      name,
      category,
      riskLevel,
      leadTime,
      performanceScore: Number(perfScore),
      stars: Number(stars),
      activeOrders: 0,
      reliability: Math.min(100, Number(perfScore) + 2),
      qualityRate: Math.min(100, Number(perfScore) + 4),
      complianceRate: Math.min(100, Number(perfScore) - 1)
    });
    setName('');
    setShowAddModal(false);
  };

  const totalSuppliers = suppliers.length + 1240; // Base count matches previous look
  const avgScore = suppliers.length > 0
    ? Math.round(suppliers.reduce((sum, s) => sum + s.performanceScore, 0) / suppliers.length)
    : 0;

  return (
    <div id="suppliers-workspace" className="p-8 max-w-7xl mx-auto space-y-8">
      {/* View Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Supplier Performance Management</h2>
        <p className="text-slate-500 text-sm mt-1">Audit operational risks, monitor fulfillment lead times, and review quality scorecards.</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Total Active Suppliers</span>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{totalSuppliers.toLocaleString()}</h3>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-2.5">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>↑ 2% from last month</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex justify-between items-center">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Avg. Performance Score</span>
            <h3 className="text-3xl font-extrabold text-slate-900 mt-2">{avgScore}/100</h3>
            <span className="text-xs text-slate-400 font-semibold block mt-2.5">→ Stable</span>
          </div>
          <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="28" cy="28" r="24" stroke="#f1f5f9" strokeWidth="4.5" fill="none" />
              <circle 
                cx="28" 
                cy="28" 
                r="24" 
                stroke="#2563eb" 
                strokeWidth="4.5" 
                fill="none" 
                strokeDasharray={`${2 * Math.PI * 24}`} 
                strokeDashoffset={`${2 * Math.PI * 24 * (1 - avgScore / 100)}`} 
              />
            </svg>
            <span className="absolute text-xs font-extrabold text-blue-600 font-sans">{avgScore}%</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">On-Time Delivery Rate (%)</span>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-2">94.5%</h3>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold mt-2.5">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>↑ 0.5% vs target</span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
            <span>Critical Risk Alerts</span>
          </span>
          <h3 className="text-3xl font-extrabold text-slate-900 mt-2">12</h3>
          <span className="text-[11px] text-slate-400 font-medium block mt-2.5">3 High Financial, 5 Geopolitical...</span>
        </div>
      </div>

      {/* Directory Table Area */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider">Registered Suppliers Ledger</h3>
            <p className="text-xs text-slate-400 mt-1">Authorized wholesale distribution partners of {currentEntity}.</p>
          </div>
          <button
            id="add-supplier-trigger-btn"
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm shadow-blue-600/10 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Supplier</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table id="suppliers-table" className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
              <tr>
                <th className="px-6 py-3.5">Supplier Name</th>
                <th className="px-6 py-3.5">Category</th>
                <th className="px-6 py-3.5">Risk Level</th>
                <th className="px-6 py-3.5">Lead Time</th>
                <th className="px-6 py-3.5">Performance Score</th>
                <th className="px-6 py-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {suppliers.map((sup, idx) => {
                let riskBadge = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                if (sup.riskLevel === 'Medium') riskBadge = 'bg-amber-50 text-amber-700 border-amber-100';
                if (sup.riskLevel === 'High') riskBadge = 'bg-red-50 text-red-700 border-red-100';

                return (
                  <tr key={sup.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-900">{sup.name}</td>
                    <td className="px-6 py-4 font-medium text-slate-500">{sup.category}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${riskBadge}`}>
                        {sup.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-slate-500 font-medium">{sup.leadTime}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div className="relative w-8 h-8 shrink-0 flex items-center justify-center">
                            <svg className="w-full h-full transform -rotate-90">
                              <circle cx="16" cy="16" r="13" stroke="#f1f5f9" strokeWidth="2.5" fill="none" />
                              <circle 
                                cx="16" 
                                cy="16" 
                                r="13" 
                                stroke={sup.performanceScore >= 90 ? '#10b981' : sup.performanceScore >= 75 ? '#f59e0b' : '#ef4444'} 
                                strokeWidth="2.5" 
                                fill="none" 
                                strokeDasharray={`${2 * Math.PI * 13}`} 
                                strokeDashoffset={`${2 * Math.PI * 13 * (1 - sup.performanceScore / 100)}`} 
                              />
                            </svg>
                            <span className="absolute text-[9px] font-extrabold text-slate-800 font-sans">{sup.performanceScore}%</span>
                          </div>
                          
                          <div className="flex items-center text-amber-400">
                            {Array.from({ length: 5 }).map((_, starIdx) => (
                              <Star 
                                key={starIdx} 
                                className={`w-3.5 h-3.5 ${starIdx < sup.stars ? 'fill-current' : 'text-slate-200'}`} 
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        id={`view-scorecard-${sup.id}`}
                        onClick={() => setShowScorecardModal(sup)}
                        className={`text-xs font-semibold px-4 py-2 rounded-lg border transition-all cursor-pointer ${
                          idx === 0 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-sm hover:bg-blue-700' 
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 shadow-sm'
                        }`}
                      >
                        View Scorecard
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* VIEW SCORECARD MODAL */}
      {showScorecardModal && (
        <div id="scorecard-modal-backdrop" className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div id="scorecard-modal-content" className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100">
            <div className="bg-[#0a1931] text-white p-6 flex justify-between items-center relative">
              <div>
                <span className="text-[10px] text-blue-400 font-mono tracking-wider block uppercase">Consolidated Wholesaler Evaluation</span>
                <h4 className="text-lg font-bold mt-1">{showScorecardModal.name}</h4>
              </div>
              <button 
                id="close-scorecard-modal"
                onClick={() => setShowScorecardModal(null)} 
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Reliability</span>
                  <strong className="text-xl font-bold text-slate-800 block mt-1">{showScorecardModal.reliability}%</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Quality Rate</span>
                  <strong className="text-xl font-bold text-slate-800 block mt-1">{showScorecardModal.qualityRate}%</strong>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Compliance</span>
                  <strong className="text-xl font-bold text-slate-800 block mt-1">{showScorecardModal.complianceRate}%</strong>
                </div>
              </div>

              <div className="space-y-4">
                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Performance Audits</h5>
                
                <div>
                  <div className="flex justify-between text-xs text-slate-600 font-medium mb-1.5">
                    <span>On-Time Pallet Transit Compliance</span>
                    <span className="font-bold text-blue-600">{showScorecardModal.reliability}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600 rounded-full" style={{ width: `${showScorecardModal.reliability}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-600 font-medium mb-1.5">
                    <span>Manufacturing Integrity &amp; Quality</span>
                    <span className="font-bold text-emerald-600">{showScorecardModal.qualityRate}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${showScorecardModal.qualityRate}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-600 font-medium mb-1.5">
                    <span>Customs Paperwork Compliance Rate</span>
                    <span className="font-bold text-amber-600">{showScorecardModal.complianceRate}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-600 rounded-full" style={{ width: `${showScorecardModal.complianceRate}%` }} />
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 text-xs text-slate-600 leading-normal">
                <FileBadge className="w-5 h-5 text-blue-600 shrink-0" />
                <div>
                  <p className="font-bold text-blue-800">Apex Certified Wholesaler</p>
                  <p className="mt-0.5">This supplier conforms to Apex B2B quality standards, undergoes semi-annual audits, and is cleared for direct custom release routes.</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-6 py-4 flex justify-end border-t border-slate-100">
              <button 
                id="close-scorecard-footer-btn"
                onClick={() => setShowScorecardModal(null)} 
                className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Close Scorecard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEW SUPPLIER MODAL */}
      {showAddModal && (
        <div id="add-supplier-modal-backdrop" className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form 
            id="add-supplier-modal-content"
            onSubmit={handleSubmit} 
            className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-[#0a1931] text-white p-5 flex justify-between items-center">
              <h4 className="font-bold text-base flex items-center gap-1.5">
                <Plus className="w-5 h-5 text-blue-400" />
                <span>Register New Supplier</span>
              </h4>
              <button 
                id="close-add-supplier-modal"
                type="button" 
                onClick={() => setShowAddModal(false)} 
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Supplier Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="supplier-input-name"
                  type="text"
                  required
                  placeholder="e.g. Apex Electronics Co"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Category
                  </label>
                  <select
                    id="supplier-input-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-700 bg-slate-50 focus:outline-none"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Office Supplies">Office Supplies</option>
                    <option value="Apparel">Apparel</option>
                    <option value="Hardware">Hardware</option>
                    <option value="Raw Materials">Raw Materials</option>
                    <option value="Manufacturing">Manufacturing</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Risk Assessment
                  </label>
                  <select
                    id="supplier-input-risk"
                    value={riskLevel}
                    onChange={(e) => setRiskLevel(e.target.value as any)}
                    className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-700 bg-slate-50 focus:outline-none"
                  >
                    <option value="Low">Low Risk</option>
                    <option value="Medium">Medium Risk</option>
                    <option value="High">High Risk</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Transit Lead Time
                  </label>
                  <input
                    id="supplier-input-lead"
                    type="text"
                    placeholder="e.g. 14 Days"
                    value={leadTime}
                    onChange={(e) => setLeadTime(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Performance Score (0-100)
                  </label>
                  <input
                    id="supplier-input-score"
                    type="number"
                    min="10"
                    max="100"
                    value={perfScore}
                    onChange={(e) => setPerfScore(Number(e.target.value))}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Assigned Rating (1-5 Stars)
                </label>
                <div className="flex gap-2 text-amber-400">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <button
                      key={starIdx}
                      type="button"
                      onClick={() => setStars(starIdx + 1)}
                      className="focus:outline-none cursor-pointer p-0.5"
                    >
                      <Star 
                        className={`w-5 h-5 ${starIdx < stars ? 'fill-current' : 'text-slate-200'}`} 
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-5 py-4 flex justify-end gap-2.5 border-t border-slate-100">
              <button 
                id="cancel-add-supplier-btn"
                type="button" 
                onClick={() => setShowAddModal(false)} 
                className="border border-slate-200 bg-white text-slate-600 font-semibold text-xs px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button 
                id="submit-new-supplier-btn"
                type="submit" 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Register Supplier
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SuppliersView;
