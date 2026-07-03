import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { 
  CreditCard, 
  Upload, 
  MapPin, 
  Building2, 
  FileCheck2, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { checkoutSchema, CheckoutFormData } from '../../shared/utils/validation';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCartStore } from '../../app/stores/useCartStore';
import { useCommercialStore } from '../../app/stores/useCommercialStore';
import { Order, CartItem } from '../../shared/types';

export const CheckoutView: React.FC = () => {
  const { currentEntity, setActiveScreen } = useAuthStore();
  const { cart, availableCredit, placeOrder, getUnitPrice, getSubtotal } = useCartStore();
  const { warehouses, addOrder } = useCommercialStore();

  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  // Initialize form with defaults
  const { 
    register, 
    handleSubmit, 
    setValue, 
    watch, 
    formState: { errors } 
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      warehouseId: warehouses[0]?.id || 'wh-1',
      loadingDock: 'Dock B-12',
      deliveryInstructions: 'Requires 48h carrier arrival notice.',
      shippingAddress: warehouses[0]?.address || '100 Industrial Blvd, Edison, NJ 08837',
      paymentMethod: 'credit_line',
      poNumber: 'PO-2026-9482',
      billingName: 'Apex Wholesale Solutions LLC',
      taxId: '98-7654321',
      billingContact: 'Sarah Jenkins',
      billingAddress: '450 Corporate Blvd, Suite 200, Edison, NJ 08837',
      accountingEmail: 'accounting@apexwholesale.com',
    }
  });

  const selectedWarehouseId = watch('warehouseId');
  const paymentMethod = watch('paymentMethod');

  // Handle warehouse change to sync shippingAddress
  useEffect(() => {
    const selected = warehouses.find(wh => wh.id === selectedWarehouseId);
    if (selected) {
      setValue('shippingAddress', selected.address);
    }
  }, [selectedWarehouseId, warehouses, setValue]);

  // Calculate pricing
  const calculateUnitPrice = (item: CartItem) => getUnitPrice(item.product.id, item.quantity);

  const subtotal = getSubtotal();
  const tax = Math.round(subtotal * 0.06);
  const shipping = subtotal > 0 ? 850.00 : 0.00;
  const total = subtotal + tax + shipping;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0].name);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
    }
  };

  const onSubmit = (data: CheckoutFormData) => {
    if (data.paymentMethod === 'credit_line' && total > availableCredit) {
      alert(`Insufficient available credit limit to complete purchase. Total is $${total.toLocaleString()} but available credit is $${availableCredit.toLocaleString()}. Please choose Bank Wire or contact finance.`);
      return;
    }

    // Place order in Zustand store
    const isCreditUsed = data.paymentMethod === 'credit_line';
    placeOrder(total, isCreditUsed);

    // Create a new order object for our mock ledger
    const newId = `ORD-${Math.floor(10000 + Math.random() * 90000)}`;
    const destinationWarehouse = warehouses.find(w => w.id === data.warehouseId)?.name || 'Edison Logistics Hub';
    const newOrder: Order = {
      id: newId,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      supplier: cart[0]?.product.manufacturer || 'Nexus Wholesaler',
      items: cart.map(item => `${item.quantity}x ${item.product.name}`).join(', '),
      total: total,
      status: 'Shipped',
      warehouse: destinationWarehouse,
      loadingDock: data.loadingDock,
      deliveryInstructions: data.deliveryInstructions,
      trackingNumber: `1Z999AA1012345${Math.floor(1000 + Math.random() * 9000)}`,
      customsStatus: 'Cleared',
      vesselName: 'Ever Given v206',
      estimatedArrival: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      trackingSteps: [
        {
          title: 'Processing',
          time: `${new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}, 10:00 AM`,
          status: 'completed',
          description: `Corporate transaction approved via ${data.paymentMethod === 'credit_line' ? 'authorized Credit Line' : 'Purchase Order ' + data.poNumber}.`
        },
        {
          title: 'Dispatched',
          time: `${new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}, 2:30 PM`,
          status: 'completed',
          description: 'Customs papers compiled and dispatched on a pallet via DHL Express freight cargo.'
        },
        {
          title: 'Customs Clearance',
          time: 'Active Review',
          status: 'current',
          description: 'Under commercial customs bond appraisal at terminal port.'
        },
        {
          title: 'Arrived',
          time: 'Estimated 5 Days',
          status: 'upcoming',
          description: `Scheduled to arrive at ${destinationWarehouse} - ${data.loadingDock}.`
        }
      ]
    };

    addOrder(newOrder);
    alert(`Order Placed Successfully! Registered Order ID: ${newId}`);
    setActiveScreen('orders');
  };

  if (cart.length === 0) {
    return (
      <div className="p-8 max-w-xl mx-auto text-center space-y-4">
        <h3 className="text-lg font-bold text-slate-800">No items to checkout</h3>
        <button 
          onClick={() => setActiveScreen('catalog')}
          className="bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg text-xs"
        >
          Go to Catalog
        </button>
      </div>
    );
  }

  return (
    <div id="checkout-workspace" className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Title */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Corporate Checkout &amp; Billing</h2>
        <p className="text-slate-500 text-sm mt-1">Configure shipping coordinates, loading dock schedules, and select payment terms.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Forms Section (2 Cols wide) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Shipping Details */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Shipping Details</span>
            </h3>

            <div className="space-y-4">
              {/* Warehouse Selection */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Warehouse Selection
                </label>
                <select
                  id="warehouse-selector"
                  {...register('warehouseId')}
                  className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-slate-50 hover:bg-slate-100/50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {warehouses.map((wh) => (
                    <option key={wh.id} value={wh.id}>
                      {wh.name} ({wh.address.split(',')[1]?.trim() || 'Logistics Hub'})
                    </option>
                  ))}
                </select>
                {errors.warehouseId && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.warehouseId.message}</p>
                )}
              </div>

              {/* Loading Dock Number & Delivery Instructions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Loading Dock Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="dock-number-input"
                    type="text"
                    {...register('loadingDock')}
                    placeholder="e.g. Dock B-12"
                    className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                      errors.loadingDock ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.loadingDock && (
                    <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.loadingDock.message}</p>
                  )}
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                    Delivery Instructions <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="instructions-input"
                    type="text"
                    {...register('deliveryInstructions')}
                    placeholder="e.g. Liftgate required, call beforehand"
                    className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                      errors.deliveryInstructions ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.deliveryInstructions && (
                    <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.deliveryInstructions.message}</p>
                  )}
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                  Shipping Address <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="shipping-address-input"
                  rows={2}
                  {...register('shippingAddress')}
                  placeholder="Street Address, City, State, ZIP"
                  className={`w-full border border-slate-200 rounded-lg p-2.5 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none ${
                    errors.shippingAddress ? 'border-red-500' : ''
                  }`}
                />
                {errors.shippingAddress && (
                  <p className="text-[10px] text-red-500 mt-1 font-semibold">{errors.shippingAddress.message}</p>
                )}
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <CreditCard className="w-4 h-4 text-blue-600" />
              <span>Select Payment Method</span>
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Net 30 Credit Line */}
                <label className={`border rounded-xl p-4 flex flex-col justify-between h-28 cursor-pointer transition-all ${
                  paymentMethod === 'credit_line' 
                    ? 'border-blue-600 bg-blue-50/20 ring-1 ring-blue-600' 
                    : 'border-slate-200 hover:bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 uppercase tracking-wide">Corporate Credit Line</span>
                    <input
                      type="radio"
                      value="credit_line"
                      checked={paymentMethod === 'credit_line'}
                      onChange={() => setValue('paymentMethod', 'credit_line')}
                      className="text-blue-600 focus:ring-blue-500/10 cursor-pointer"
                    />
                  </div>
                  <div className="text-left">
                    <span className="text-xs text-slate-500 block">Terms: Net 30</span>
                    <span className="text-[11px] font-mono font-bold text-blue-600 block mt-1">Avail: ${availableCredit.toLocaleString()}</span>
                  </div>
                </label>

                {/* Purchase Order (PO) */}
                <label className={`border rounded-xl p-4 flex flex-col justify-between h-28 cursor-pointer transition-all ${
                  paymentMethod === 'po_number' 
                    ? 'border-blue-600 bg-blue-50/20 ring-1 ring-blue-600' 
                    : 'border-slate-200 hover:bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 uppercase tracking-wide">PO Number Input</span>
                    <input
                      type="radio"
                      value="po_number"
                      checked={paymentMethod === 'po_number'}
                      onChange={() => setValue('paymentMethod', 'po_number')}
                      className="text-blue-600 focus:ring-blue-500/10 cursor-pointer"
                    />
                  </div>
                  <div className="text-left">
                    <span className="text-xs text-slate-500 block">Terms: Bill Back</span>
                    <span className="text-[11px] font-mono font-bold text-blue-600 block mt-1">Pending Ledger Match</span>
                  </div>
                </label>

                {/* Bank Wire Transfer */}
                <label className={`border rounded-xl p-4 flex flex-col justify-between h-28 cursor-pointer transition-all ${
                  paymentMethod === 'bank_wire' 
                    ? 'border-blue-600 bg-blue-50/20 ring-1 ring-blue-600' 
                    : 'border-slate-200 hover:bg-slate-50'
                }`}>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-slate-800 uppercase tracking-wide">Bank Wire Transfer</span>
                    <input
                      type="radio"
                      value="bank_wire"
                      checked={paymentMethod === 'bank_wire'}
                      onChange={() => setValue('paymentMethod', 'bank_wire')}
                      className="text-blue-600 focus:ring-blue-500/10 cursor-pointer"
                    />
                  </div>
                  <div className="text-left">
                    <span className="text-xs text-slate-500 block">Direct Clearing</span>
                    <span className="text-[11px] font-mono font-bold text-blue-600 block mt-1">Zero Fee Clearance</span>
                  </div>
                </label>
              </div>

              {paymentMethod === 'po_number' && (
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200/60 flex flex-col gap-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Purchase Order Code / Identifier
                  </label>
                  <input
                    id="po-number-text-input"
                    type="text"
                    {...register('poNumber')}
                    placeholder="e.g. PO-2026-X82"
                    className={`w-full max-w-sm border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                      errors.poNumber ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.poNumber && (
                    <p className="text-[10px] text-red-500 font-semibold">{errors.poNumber.message}</p>
                  )}
                </div>
              )}

              {paymentMethod === 'bank_wire' && (
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-200/60 grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="text-xs text-slate-600 space-y-1 bg-white p-3 rounded-lg border border-slate-100">
                    <p className="font-bold text-slate-800 border-b border-slate-100 pb-1 mb-2 font-mono uppercase tracking-wider text-[10px]">Wire Instructions</p>
                    <div className="flex justify-between"><span>Bank Name:</span> <strong className="text-slate-800">Apex National Bank</strong></div>
                    <div className="flex justify-between"><span>Account Number:</span> <strong className="text-slate-800 font-mono">3902-9482-1192-38</strong></div>
                    <div className="flex justify-between"><span>Swift Code:</span> <strong className="text-slate-800 font-mono">APEXUS22XXX</strong></div>
                    <div className="flex justify-between"><span>Reference Code:</span> <strong className="text-blue-600 font-mono">NEX-92842</strong></div>
                  </div>

                  <div 
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-4 text-center transition-colors relative min-h-[110px] ${
                      dragActive ? 'border-blue-500 bg-blue-50/20' : 'border-slate-300 bg-white hover:bg-slate-50'
                    }`}
                  >
                    <input
                      id="wire-proof-upload"
                      type="file"
                      accept=".pdf,.png,.jpg"
                      onChange={handleFileSelect}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <Upload className="w-6 h-6 text-slate-400 mb-1" />
                    {uploadedFile ? (
                      <div className="text-emerald-600 font-bold text-xs flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span className="truncate max-w-[150px]">{uploadedFile}</span>
                      </div>
                    ) : (
                      <>
                        <p className="text-xs text-slate-600 font-medium">Drag &amp; drop payment proof</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">PDF here or <span className="text-blue-600 underline">browse files</span></p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Corporate Billing & Tax Info */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span>Corporate Billing &amp; Tax Info</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Company Legal Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="billing-legal-name"
                  type="text"
                  {...register('billingName')}
                  className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    errors.billingName ? 'border-red-500 font-semibold' : ''
                  }`}
                />
                {errors.billingName && (
                  <p className="text-[10px] text-red-500 font-semibold">{errors.billingName.message}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Tax ID / VAT Number <span className="text-red-500">*</span>
                </label>
                <input
                  id="billing-tax-id"
                  type="text"
                  {...register('taxId')}
                  className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    errors.taxId ? 'border-red-500' : ''
                  }`}
                />
                {errors.taxId && (
                  <p className="text-[10px] text-red-500 font-semibold">{errors.taxId.message}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Billing Contact Person <span className="text-red-500">*</span>
                </label>
                <input
                  id="billing-contact"
                  type="text"
                  {...register('billingContact')}
                  className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    errors.billingContact ? 'border-red-500' : ''
                  }`}
                />
                {errors.billingContact && (
                  <p className="text-[10px] text-red-500 font-semibold">{errors.billingContact.message}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Accounting Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="billing-email"
                  type="email"
                  {...register('accountingEmail')}
                  className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    errors.accountingEmail ? 'border-red-500' : ''
                  }`}
                />
                {errors.accountingEmail && (
                  <p className="text-[10px] text-red-500 font-semibold">{errors.accountingEmail.message}</p>
                )}
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  Billing Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="billing-address"
                  type="text"
                  {...register('billingAddress')}
                  className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
                    errors.billingAddress ? 'border-red-500' : ''
                  }`}
                />
                {errors.billingAddress && (
                  <p className="text-[10px] text-red-500 font-semibold">{errors.billingAddress.message}</p>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Sidebar: Order Summary & Place Button (1 Col) */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-5">
          <h3 className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider border-b border-slate-100 pb-3">Order Summary</h3>
          
          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 pr-1">
            {cart.map((item) => {
              const activeUnitPrice = calculateUnitPrice(item);
              return (
                <div key={item.product.id} className="py-2.5 flex justify-between items-center text-xs gap-3">
                  <div className="truncate max-w-[150px]">
                    <span className="font-semibold text-slate-800 block truncate">{item.product.name}</span>
                    <span className="text-[10px] text-slate-400 block font-mono">Qty: {item.quantity} units</span>
                  </div>
                  <span className="font-bold text-slate-900 shrink-0">
                    ${(activeUnitPrice * item.quantity).toLocaleString()}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="h-px bg-slate-100"></div>

          {/* Totals Summary */}
          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-900">${subtotal.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (6%):</span>
              <span className="font-semibold text-slate-900">${tax.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="flex justify-between">
              <span>Pallet Freight Shipping:</span>
              <span className="font-semibold text-slate-900">${shipping.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
            <div className="h-px bg-slate-100 my-1"></div>
            <div className="flex justify-between text-sm font-extrabold text-slate-900">
              <span>Grand Total:</span>
              <span className="text-base text-blue-600">${total.toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
            </div>
          </div>

          {/* Place Order CTA Button */}
          <button
            id="place-order-submit-btn"
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-lg text-sm transition-all flex items-center justify-center gap-2 shadow-md shadow-blue-600/15 cursor-pointer"
          >
            <FileCheck2 className="w-4.5 h-4.5 shrink-0" />
            <span>Place Corporate Order</span>
          </button>

          {/* Term Verification Note */}
          <p className="text-[10px] text-slate-400 leading-normal text-center pt-2">
            By clicking "Place Corporate Order", you authorize {currentEntity} to post a ${total.toLocaleString()} debit on credit lines or verify uploaded wire references.
          </p>
        </div>

      </form>
    </div>
  );
};

export default CheckoutView;
