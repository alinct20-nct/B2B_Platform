import React, { useState } from 'react';
import { 
  Building, 
  MapPin, 
  Users, 
  ShieldCheck, 
  Upload, 
  Download, 
  Trash2, 
  Plus, 
  Check, 
  X,
  FileText
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCommercialStore } from '../../app/stores/useCommercialStore';

export const SettingsView: React.FC = () => {
  const { currentEntity } = useAuthStore();
  const { 
    team, 
    warehouses, 
    documents, 
    addTeamMember, 
    addWarehouse, 
    addDocument, 
    removeDocument 
  } = useCommercialStore();

  const [activeSubTab, setActiveSubTab] = useState<'company' | 'logistics' | 'team'>('company');

  // Company Profile states
  const [legalName, setLegalName] = useState('Apex Wholesale Solutions LLC');
  const [regNum, setRegNum] = useState('US-DE-12345678');
  const [incDate, setIncDate] = useState('January 15, 2010');
  const [country, setCountry] = useState('United States');
  const [taxId, setTaxId] = useState('98-7654321');
  const [vatNum, setVatNum] = useState('N/A');

  // Modal Triggers
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showWarehouseModal, setShowWarehouseModal] = useState(false);

  // Invite states
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'Finance Approver' | 'Purchaser' | 'Viewer'>('Purchaser');

  // Warehouse states
  const [whName, setWhName] = useState('');
  const [whAddress, setWhAddress] = useState('');
  const [whDockNotes, setWhDockNotes] = useState('');
  const [whHours, setWhHours] = useState('Mon - Fri, 6AM - 6PM');

  // Document states
  const [uploadProgress, setUploadProgress] = useState<{ [key: string]: boolean }>({});

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName || !inviteEmail) {
      alert('Please fill out the Name and Email fields.');
      return;
    }
    addTeamMember({
      name: inviteName,
      email: inviteEmail,
      role: inviteRole,
      status: 'Pending Invite'
    });
    setInviteName('');
    setInviteEmail('');
    setShowInviteModal(false);
  };

  const handleWarehouseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whName || !whAddress || !whDockNotes) {
      alert('Please fill out all Warehouse fields.');
      return;
    }
    addWarehouse({
      name: whName,
      address: whAddress,
      dockNotes: whDockNotes,
      deliveryHours: whHours
    });
    setWhName('');
    setWhAddress('');
    setWhDockNotes('');
    setShowWarehouseModal(false);
  };

  const handleDocumentUpload = (type: string) => {
    setUploadProgress(prev => ({ ...prev, [type]: true }));
    setTimeout(() => {
      const docName = `Apex_${type.replace(/\s+/g, '_')}_2026.pdf`;
      addDocument({
        name: docName,
        type,
        uploadDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        size: '1.5 MB'
      });
      setUploadProgress(prev => ({ ...prev, [type]: false }));
    }, 1500);
  };

  const handleSaveChanges = () => {
    alert('Corporate Entity Profile changes saved successfully! These credentials are now synced on checkout invoices.');
  };

  return (
    <div id="settings-workspace" className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Corporate Profile &amp; Settings</h2>
        <p className="text-slate-500 text-sm mt-1">Manage legal business certifications, cargo warehouse registries, and employee access controls.</p>
      </div>

      {/* Sub-tab Navigation */}
      <div className="flex border-b border-slate-200">
        <button
          id="tab-btn-company"
          onClick={() => setActiveSubTab('company')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeSubTab === 'company' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Company Profile
        </button>
        <button
          id="tab-btn-logistics"
          onClick={() => setActiveSubTab('logistics')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeSubTab === 'logistics' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Warehouse Logistics
        </button>
        <button
          id="tab-btn-team"
          onClick={() => setActiveSubTab('team')}
          className={`px-5 py-3 text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeSubTab === 'team' 
              ? 'border-blue-600 text-blue-600' 
              : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          Team Management
        </button>
      </div>

      {/* SUB-TAB 1: COMPANY PROFILE */}
      {activeSubTab === 'company' && (
        <div id="settings-company-tab" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Legal and Tax forms (2 Cols wide) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Legal Entity */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <Building className="w-4.5 h-4.5 text-blue-600" />
                <span>Legal Entity Information</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Company Legal Name
                  </label>
                  <input
                    id="set-legal-name"
                    type="text"
                    value={legalName}
                    onChange={(e) => setLegalName(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Registration Number
                  </label>
                  <input
                    id="set-reg-num"
                    type="text"
                    value={regNum}
                    onChange={(e) => setRegNum(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Date of Incorporation
                  </label>
                  <input
                    id="set-inc-date"
                    type="text"
                    value={incDate}
                    onChange={(e) => setIncDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Country of Registration
                  </label>
                  <input
                    id="set-country"
                    type="text"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            </div>

            {/* Tax Identification */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="w-4.5 h-4.5 text-blue-600" />
                <span>Tax Identification</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Tax ID / EIN
                  </label>
                  <input
                    id="set-tax-id"
                    type="text"
                    value={taxId}
                    onChange={(e) => setTaxId(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    VAT Number (optional)
                  </label>
                  <input
                    id="set-vat-num"
                    type="text"
                    value={vatNum}
                    onChange={(e) => setVatNum(e.target.value)}
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                id="cancel-settings-btn"
                type="button"
                onClick={() => alert('Changes discarded')}
                className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="save-settings-btn"
                type="button"
                onClick={handleSaveChanges}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-5 py-2.5 rounded-lg transition-colors flex items-center gap-1 cursor-pointer shadow-sm shadow-blue-600/10"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save Changes</span>
              </button>
            </div>
          </div>

          {/* Document Management Sidebar */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
            <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider border-b border-slate-100 pb-3">Document Management</h3>
            
            <div className="space-y-4">
              {['Business License', 'Tax Exemption Certificate', 'Articles of Incorporation'].map((docType) => {
                const doc = documents.find(d => d.type === docType);
                const isUploading = uploadProgress[docType];

                return (
                  <div key={docType} className="space-y-2 text-xs border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <span className="font-bold text-slate-500 uppercase tracking-wider text-[10px] block">{docType}</span>
                    
                    {doc ? (
                      <div className="flex items-center justify-between p-2.5 bg-slate-50 border border-slate-200/60 rounded-lg gap-2">
                        <div className="truncate flex-1">
                          <span className="font-semibold text-slate-800 truncate block text-[11px]" title={doc.name}>
                            {doc.name}
                          </span>
                          <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">{doc.size} • uploaded {doc.uploadDate}</span>
                        </div>
                        <div className="flex gap-1 shrink-0">
                          <button
                            onClick={() => alert(`Downloading secure document: ${doc.name}`)}
                            className="text-slate-400 hover:text-blue-600 p-1.5 rounded hover:bg-white border border-transparent hover:border-slate-100 transition-all cursor-pointer"
                            title="Download PDF"
                          >
                            <Download className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => removeDocument(doc.id)}
                            className="text-slate-400 hover:text-red-600 p-1.5 rounded hover:bg-white border border-transparent hover:border-slate-100 transition-all cursor-pointer"
                            title="Delete file"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleDocumentUpload(docType)}
                        disabled={isUploading}
                        className="w-full bg-white hover:bg-slate-50 text-blue-600 border border-dashed border-blue-300 rounded-lg py-2 flex items-center justify-center gap-1 font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5 shrink-0" />
                        <span>{isUploading ? 'Uploading...' : 'Upload New Document'}</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: WAREHOUSE LOGISTICS */}
      {activeSubTab === 'logistics' && (
        <div id="settings-logistics-tab" className="space-y-6">
          <div className="flex justify-between items-center bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
            <div>
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider">Cargo Warehouse Locations</h3>
              <p className="text-slate-500 text-xs mt-1">Designated commercial hubs where palletized freights arrive.</p>
            </div>
            <button
              id="add-warehouse-trigger"
              onClick={() => setShowWarehouseModal(true)}
              className="bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Location</span>
            </button>
          </div>

          <div id="warehouses-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {warehouses.map((wh) => (
              <div key={wh.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4 hover:shadow-md transition-all relative">
                <div className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm leading-tight">{wh.name}</h4>
                    <p className="text-slate-400 text-xs font-medium mt-1 leading-snug">{wh.address}</p>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs text-slate-600 pt-3 border-t border-slate-100">
                  <div>
                    <span className="font-bold text-[10px] text-slate-400 uppercase tracking-wider block font-mono">Loading Dock Notes:</span>
                    <p className="text-slate-500 leading-normal mt-0.5 font-sans">{wh.dockNotes}</p>
                  </div>
                  <div className="flex justify-between items-center font-mono text-[11px] pt-1.5">
                    <span className="text-slate-400 font-bold uppercase tracking-wider">Delivery Hours:</span>
                    <strong className="text-slate-800">{wh.deliveryHours}</strong>
                  </div>
                </div>
              </div>
            ))}

            <div 
              onClick={() => setShowWarehouseModal(true)}
              className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50/50 hover:bg-blue-50/5 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-all min-h-[220px]"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400">
                <Plus className="w-5 h-5" />
              </div>
              <p className="font-bold text-sm text-slate-700">Add New Location</p>
              <p className="text-xs text-slate-400 max-w-xs mt-0.5">Register a secondary corporate dock site for pallet routing.</p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: TEAM MANAGEMENT */}
      {activeSubTab === 'team' && (
        <div id="settings-team-tab" className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider">Team Member Accounts</h3>
              <p className="text-slate-500 text-xs mt-1">Grant procurement, billing, or viewer credentials to staff.</p>
            </div>
            <button
              id="invite-user-trigger"
              onClick={() => setShowInviteModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm shadow-blue-600/10 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Invite User</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table id="team-table" className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
                <tr>
                  <th className="px-6 py-3.5">Name</th>
                  <th className="px-6 py-3.5">Email Address</th>
                  <th className="px-6 py-3.5">Permission Role</th>
                  <th className="px-6 py-3.5 text-center">Status</th>
                  <th className="px-6 py-3.5 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {team.map((member) => {
                  let roleColor = 'bg-slate-100 text-slate-700 border-slate-200';
                  if (member.role === 'Finance Approver') roleColor = 'bg-blue-50 text-blue-700 border-blue-100';
                  if (member.role === 'Purchaser') roleColor = 'bg-indigo-50 text-indigo-700 border-indigo-100';

                  return (
                    <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {member.avatarUrl ? (
                            <img
                              src={member.avatarUrl}
                              alt={member.name}
                              className="w-9 h-9 rounded-full object-cover border border-slate-200"
                            />
                          ) : (
                            <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold font-sans">
                              {member.name.charAt(0)}
                            </div>
                          )}
                          <span className="font-bold text-slate-900 text-sm">{member.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-mono text-xs text-slate-500 font-medium">{member.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${roleColor}`}>
                          {member.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${
                          member.status === 'Active' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100' 
                            : 'bg-amber-50 text-amber-700 border-amber-100'
                        }`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => alert(`Modifying access permissions for: ${member.name}`)}
                          className="text-slate-400 hover:text-slate-900 font-extrabold text-sm px-2 cursor-pointer"
                        >
                          •••
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* INVITE USER MODAL */}
      {showInviteModal && (
        <div id="invite-modal-backdrop" className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form 
            id="invite-modal-content"
            onSubmit={handleInviteSubmit} 
            className="bg-white rounded-2xl max-w-sm w-full overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-[#0a1931] text-white p-5 flex justify-between items-center">
              <h4 className="font-bold text-base flex items-center gap-1.5">
                <Users className="w-5 h-5 text-blue-400" />
                <span>Invite Team Member</span>
              </h4>
              <button 
                id="close-invite-modal"
                type="button" 
                onClick={() => setShowInviteModal(false)} 
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="invite-input-name"
                  type="text"
                  required
                  placeholder="e.g. Emily Davis"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Corporate Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="invite-input-email"
                  type="email"
                  required
                  placeholder="e.g. emily.davis@apex.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Assigned Permission Role
                </label>
                <select
                  id="invite-input-role"
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as any)}
                  className="w-full border border-slate-200 rounded-lg px-2 py-2 text-xs text-slate-700 bg-slate-50 focus:outline-none"
                >
                  <option value="Purchaser">Purchaser (Create bulk orders &amp; RFQs)</option>
                  <option value="Finance Approver">Finance Approver (Sign off credit limit charges)</option>
                  <option value="Viewer">Viewer (Read-only transit tracking reports)</option>
                </select>
              </div>
            </div>

            <div className="bg-slate-50 px-5 py-4 flex justify-end gap-2 border-t border-slate-100">
              <button 
                id="cancel-invite-btn"
                type="button" 
                onClick={() => setShowInviteModal(false)} 
                className="border border-slate-200 bg-white text-slate-600 font-semibold text-xs px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button 
                id="submit-invite-btn"
                type="submit" 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Send Invitation
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ADD WAREHOUSE MODAL */}
      {showWarehouseModal && (
        <div id="warehouse-modal-backdrop" className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <form 
            id="warehouse-modal-content"
            onSubmit={handleWarehouseSubmit} 
            className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100"
          >
            <div className="bg-[#0a1931] text-white p-5 flex justify-between items-center">
              <h4 className="font-bold text-base flex items-center gap-1.5">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span>Register Warehouse Location</span>
              </h4>
              <button 
                id="close-warehouse-modal"
                type="button" 
                onClick={() => setShowWarehouseModal(false)} 
                className="text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Warehouse Hub Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="wh-input-name"
                  type="text"
                  required
                  placeholder="e.g. Southern Logistics Depot"
                  value={whName}
                  onChange={(e) => setWhName(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Full Street Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="wh-input-address"
                  type="text"
                  required
                  placeholder="Street, City, State, ZIP"
                  value={whAddress}
                  onChange={(e) => setWhAddress(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Loading Dock Notes <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="wh-input-dock"
                  required
                  rows={2}
                  placeholder="Specify dock heights, notice intervals, or carrier driver requirements..."
                  value={whDockNotes}
                  onChange={(e) => setWhDockNotes(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 focus:outline-none resize-none leading-normal"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Delivery Hours
                </label>
                <input
                  id="wh-input-hours"
                  type="text"
                  value={whHours}
                  onChange={(e) => setWhHours(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-slate-50 px-5 py-4 flex justify-end gap-2 border-t border-slate-100">
              <button 
                id="cancel-warehouse-btn"
                type="button" 
                onClick={() => setShowWarehouseModal(false)} 
                className="border border-slate-200 bg-white text-slate-600 font-semibold text-xs px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button 
                id="submit-warehouse-btn"
                type="submit" 
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
              >
                Register Location
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default SettingsView;
