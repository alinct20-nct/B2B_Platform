import React, { useState } from 'react';
import { 
  Trash2, 
  ArrowRight, 
  Sparkles, 
  FileText, 
  Calendar, 
  Truck,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCartStore } from '../../app/stores/useCartStore';
import { useCommercialStore } from '../../app/stores/useCommercialStore';
import { CartItem, RFQ } from '../../shared/types';

export const CartView: React.FC = () => {
  const { setActiveScreen } = useAuthStore();
  const { cart, updateQty, removeItem, resetCart, getUnitPrice, getSubtotal, getTotalWeight, getEstimatedVolume } = useCartStore();
  const { addRFQ } = useCommercialStore();

  const [showRfqForm, setShowRfqForm] = useState(false);
  const [targetBudget, setTargetBudget] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [logisticalNotes, setLogisticalNotes] = useState('');
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  // Helper to calculate tier price based on current quantity using store selector
  const calculateUnitPrice = (item: CartItem) => getUnitPrice(item.product.id, item.quantity);

  const getActiveTierLabel = (item: CartItem) => {
    let label = 'Tier 1';
    item.product.priceTiers.forEach((tier, idx) => {
      if (item.quantity >= tier.minQty) {
        label = `Tier ${idx + 1}`;
      }
    });
    return label;
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getSubtotal();
  const estimatedTax = Math.round(subtotal * 0.06);
  const shippingEstimate = subtotal > 0 ? 850.00 : 0.00;
  const total = subtotal + estimatedTax + shippingEstimate;

  const totalWeight = getTotalWeight();
  const estimatedVolume = getEstimatedVolume();

  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetBudget || !deliveryDate) {
      alert('Please fill out the Target Budget and Delivery Date fields.');
      return;
    }

    const newId = `RFQ-${Math.floor(100 + Math.random() * 900)}`;
    const newRfq: RFQ = {
      id: newId,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: 'Awaiting Approval',
      items: cart.map(item => `${item.quantity}x ${item.product.name}`).join(', '),
      targetBudget: parseFloat(targetBudget),
      deliveryDate,
      logisticalNotes
    };

    addRFQ(newRfq);
    setRfqSubmitted(true);
    resetCart();

    setTimeout(() => {
      setRfqSubmitted(false);
      setShowRfqForm(false);
      setTargetBudget('');
      setDeliveryDate('');
      setLogisticalNotes('');
      setActiveScreen('orders');
    }, 2000);
  };

  return (
    <div id="cart-workspace" className="p-8 max-w-7xl mx-auto space-y-8">
      {/* View Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Bulk Cart &amp; RFQ Management</h2>
          <p className="text-slate-500 text-sm mt-1">Review your wholesale line items, adjust pallet sizes, or request formal customized quotes (RFQ).</p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl py-20 text-center flex flex-col items-center shadow-sm">
          <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 mb-4 shadow-inner">
            <Trash2 className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-700 text-lg">Your Bulk Cart is Empty</h3>
          <p className="text-slate-400 text-sm mt-1 max-w-xs">Browse our active wholesale catalogs and add high-volume pallet shipments to checkout.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left panel: Product List Table */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider">Your Order Items</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table id="cart-items-table" className="w-full text-left text-sm text-slate-600">
                <thead className="bg-slate-50/70 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase font-mono tracking-wider">
                  <tr>
                    <th className="px-6 py-3.5">Product Details</th>
                    <th className="px-6 py-3.5">SKU</th>
                    <th className="px-6 py-3.5">Unit Price (Tiered)</th>
                    <th className="px-6 py-3.5 text-center">Quantity</th>
                    <th className="px-6 py-3.5 text-right">Weight/Volume</th>
                    <th className="px-6 py-3.5 text-right">Row Total</th>
                    <th className="px-6 py-3.5 text-center"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {cart.map((item) => {
                    const activeUnitPrice = calculateUnitPrice(item);
                    const rowTotal = activeUnitPrice * item.quantity;
                    const rowWeight = item.product.weightPerUnit * item.quantity;
                    const rowVolume = Math.round((rowWeight / 100) * 1.1 * 10) / 10;

                    return (
                      <tr key={item.product.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.product.imageUrl}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-12 h-12 rounded border border-slate-200 object-cover shrink-0"
                            />
                            <div>
                              <span className="font-semibold text-slate-900 block leading-snug max-w-[180px] truncate" title={item.product.name}>
                                {item.product.name}
                              </span>
                              <span className="text-[10px] text-slate-400 block mt-0.5">{item.product.category}</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-mono text-xs text-slate-500 font-medium">{item.product.sku}</td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-800">${activeUnitPrice.toFixed(2)}</div>
                          <span className="text-[10px] bg-blue-50 text-blue-700 font-semibold px-2 py-0.5 rounded-full border border-blue-100 font-mono inline-block mt-0.5">
                            {getActiveTierLabel(item)} Price
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="inline-flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
                            <button
                              onClick={() => updateQty(item.product.id, Math.max(item.product.moq, item.quantity - 10))}
                              disabled={item.quantity <= item.product.moq}
                              className="px-2 py-1 hover:bg-slate-50 text-slate-500 transition-colors cursor-pointer font-bold disabled:opacity-20"
                            >
                              -
                            </button>
                            <span className="w-10 text-center font-bold text-slate-800 text-xs font-mono">{item.quantity}</span>
                            <button
                              onClick={() => updateQty(item.product.id, item.quantity + 10)}
                              className="px-2 py-1 hover:bg-slate-50 text-slate-500 transition-colors cursor-pointer font-bold"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-[9px] text-slate-400 block mt-1 font-mono">MOQ: {item.product.moq}</span>
                        </td>
                        <td className="px-6 py-4 text-right font-mono text-xs text-slate-500">
                          <div>{rowWeight >= 1000 ? `${(rowWeight / 1000).toFixed(1)} t` : `${rowWeight.toLocaleString()} kg`}</div>
                          <div className="text-[10px] text-slate-400">{rowVolume > 0 ? `${rowVolume} m³` : '0.1 m³'}</div>
                        </td>
                        <td className="px-6 py-4 text-right font-bold text-slate-900">${rowTotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
                        <td className="px-6 py-4 text-center">
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-slate-400 hover:text-red-600 p-1 rounded hover:bg-slate-50 transition-all cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Total items & weight summary footer */}
            <div className="bg-slate-50 px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-t border-slate-100">
              <div className="flex gap-6 text-xs text-slate-500 font-mono">
                <span>Total Items: <strong className="text-slate-800">{totalItems} units</strong></span>
                <span>Combined Cargo Weight: <strong className="text-slate-800">{totalWeight >= 1000 ? `${(totalWeight / 1000).toFixed(2)} Metric Tons` : `${totalWeight.toLocaleString()} kg`}</strong></span>
                <span>Cargo Volume: <strong className="text-slate-800">{estimatedVolume} m³</strong></span>
              </div>
              <div className="font-semibold text-slate-800">
                Subtotal ({cart.length} item rows): <span className="text-xl font-bold text-slate-900">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
            </div>
          </div>

          {/* Right panel: Summary Card & RFQ Popover Form */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider border-b border-slate-100 pb-3">Order Summary &amp; Actions</h3>
              
              <div className="space-y-2.5 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-900">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Corp Tax (6%):</span>
                  <span className="font-semibold text-slate-900">${estimatedTax.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="flex justify-between">
                  <span className="flex items-center gap-1">
                    <span>Shipping Estimate:</span>
                    <Truck className="w-3.5 h-3.5 text-slate-400" />
                  </span>
                  <span className="font-semibold text-slate-900">${shippingEstimate.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
                <div className="h-px bg-slate-100 my-1"></div>
                <div className="flex justify-between text-base font-extrabold text-slate-900">
                  <span>Total Due (Net 30):</span>
                  <span className="text-lg text-blue-600">${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  id="checkout-proceed-btn"
                  onClick={() => setActiveScreen('checkout')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg text-sm transition-all flex items-center justify-center gap-2 shadow-sm shadow-blue-500/15 cursor-pointer"
                >
                  <span>Proceed to Corporate Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  id="cart-rfq-toggle-btn"
                  onClick={() => setShowRfqForm(!showRfqForm)}
                  className="w-full bg-white hover:bg-slate-50 text-blue-600 border border-blue-200 font-semibold py-2.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Request Custom Quote (RFQ)</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showRfqForm ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

            {/* RFQ popover panel */}
            {showRfqForm && (
              <div id="rfq-form-card" className="bg-slate-50 border border-slate-200 rounded-xl p-5 shadow-inner space-y-4">
                <div className="flex items-start gap-2 border-b border-slate-200 pb-3">
                  <FileText className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">Request a Custom Quote</h4>
                    <p className="text-[11px] text-slate-400 leading-normal mt-0.5">Submit custom targets to procurement. A manager will reply within 48 hours.</p>
                  </div>
                </div>

                {rfqSubmitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg p-4 text-center space-y-2">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                    <p className="font-bold text-sm">RFQ Submitted Successfully!</p>
                    <p className="text-xs text-emerald-600 font-medium">Your proposal is logged. Track review in Bulk Orders.</p>
                  </div>
                ) : (
                  <form onSubmit={handleRfqSubmit} className="space-y-3.5">
                    {/* Target Budget */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                        Target Budget (USD)
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 text-xs font-semibold">$</span>
                        <input
                          id="rfq-budget-input"
                          type="number"
                          placeholder="e.g. 15000"
                          value={targetBudget}
                          onChange={(e) => setTargetBudget(e.target.value)}
                          className="w-full pl-7 pr-3 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* Delivery Date */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                        Requested Delivery Date (MM/DD/YYYY)
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                          <Calendar className="w-3.5 h-3.5" />
                        </span>
                        <input
                          id="rfq-date-input"
                          type="date"
                          value={deliveryDate}
                          onChange={(e) => setDeliveryDate(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors"
                          required
                        />
                      </div>
                    </div>

                    {/* Logistical Notes */}
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                        Logistical Notes (Optional)
                      </label>
                      <textarea
                        id="rfq-notes-input"
                        placeholder="Enter any specific shipping requirements, specialized freight instructions, or site loading dock heights..."
                        rows={3}
                        value={logisticalNotes}
                        onChange={(e) => setLogisticalNotes(e.target.value)}
                        className="w-full p-2.5 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors resize-none leading-normal"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      id="rfq-submit-btn"
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Submit RFQ Proposal</span>
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
};

export default CartView;
