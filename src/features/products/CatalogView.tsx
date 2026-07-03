import React, { useState } from 'react';
import { 
  Plus, 
  Minus, 
  ShoppingCart, 
  Check, 
  Filter, 
  RefreshCcw, 
  AlertCircle,
  Package
} from 'lucide-react';
import { useAuthStore } from '../../app/stores/useAuthStore';
import { useCartStore } from '../../app/stores/useCartStore';
import { INITIAL_PRODUCTS } from '../../shared/data';
import { Product } from '../../shared/types';

export const CatalogView: React.FC = () => {
  const { searchVal } = useAuthStore();
  const { addToCart, getUnitPrice } = useCartStore();

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStock, setSelectedStock] = useState<string[]>([]);
  const [selectedMfrs, setSelectedMfrs] = useState<string[]>([]);

  // Local state for product quantities
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [addedAnimation, setAddedAnimation] = useState<{ [key: string]: boolean }>({});

  const categories = ['Electronics', 'Office Supplies', 'Apparel', 'Hardware'];
  const stockStatuses = ['In Stock', 'Low Stock', 'Out of Stock'];
  const manufacturers = ['Acme Corp', 'Global Source', 'Tech Solutions', 'OmniBrands'];

  // Handle category toggle
  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  // Handle stock toggle
  const toggleStock = (status: string) => {
    setSelectedStock(prev => 
      prev.includes(status) ? prev.filter(s => s !== status) : [...prev, status]
    );
  };

  // Handle manufacturer toggle
  const toggleMfr = (mfr: string) => {
    setSelectedMfrs(prev => 
      prev.includes(mfr) ? prev.filter(m => m !== mfr) : [...prev, mfr]
    );
  };

  // Clear all filters
  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedStock([]);
    setSelectedMfrs([]);
  };

  // Filter items
  const filteredProducts = INITIAL_PRODUCTS.filter(prod => {
    // Search match
    if (searchVal && !prod.name.toLowerCase().includes(searchVal.toLowerCase()) && !prod.sku.toLowerCase().includes(searchVal.toLowerCase())) {
      return false;
    }
    // Category match
    if (selectedCategories.length > 0 && !selectedCategories.includes(prod.category)) {
      return false;
    }
    // Stock match
    if (selectedStock.length > 0 && !selectedStock.includes(prod.stockStatus)) {
      return false;
    }
    // Manufacturer match
    if (selectedMfrs.length > 0 && !selectedMfrs.includes(prod.manufacturer)) {
      return false;
    }
    return true;
  });

  // Get quantity for a product
  const getProductQty = (prod: Product) => {
    return quantities[prod.id] !== undefined ? quantities[prod.id] : prod.moq;
  };

  // Handle quantity changes with MOQ constraints
  const adjustQty = (prod: Product, delta: number) => {
    const current = getProductQty(prod);
    const newVal = Math.max(prod.moq, current + delta);
    setQuantities(prev => ({ ...prev, [prod.id]: newVal }));
  };

  const handleManualQtyChange = (prod: Product, val: string) => {
    const num = parseInt(val, 10);
    if (!isNaN(num)) {
      setQuantities(prev => ({ ...prev, [prod.id]: Math.max(prod.moq, num) }));
    }
  };

  const handleAddClick = (prod: Product) => {
    const qty = getProductQty(prod);
    addToCart(prod, qty);
    
    // Play added success animation
    setAddedAnimation(prev => ({ ...prev, [prod.id]: true }));
    setTimeout(() => {
      setAddedAnimation(prev => ({ ...prev, [prod.id]: false }));
    }, 1200);
  };

  return (
    <div id="catalog-workspace" className="p-8 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside id="catalog-filters-sidebar" className="w-full md:w-64 shrink-0 bg-white border border-slate-200 rounded-xl p-5 h-fit md:sticky md:top-20 self-start space-y-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="font-bold text-slate-900 text-sm uppercase font-mono tracking-wider flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-500" />
            <span>Refine Search</span>
          </span>
          {(selectedCategories.length > 0 || selectedStock.length > 0 || selectedMfrs.length > 0) && (
            <button 
              id="clear-filters-btn"
              onClick={resetFilters} 
              className="text-xs text-blue-600 font-semibold flex items-center gap-1 hover:underline cursor-pointer"
            >
              <RefreshCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Product Categories</h4>
          <div className="flex flex-col gap-2">
            {categories.map(cat => (
              <label key={cat} className="flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer hover:text-slate-900 transition-colors">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => toggleCategory(cat)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 w-4 h-4 cursor-pointer"
                />
                <span>{cat}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Stock Status */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Stock Status</h4>
          <div className="flex flex-col gap-2">
            {stockStatuses.map(status => {
              let badgeColor = 'bg-slate-100 text-slate-700';
              if (status === 'In Stock') badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-100';
              if (status === 'Low Stock') badgeColor = 'bg-amber-50 text-amber-700 border-amber-100';
              if (status === 'Out of Stock') badgeColor = 'bg-red-50 text-red-700 border-red-100';

              return (
                <label key={status} className="flex items-center justify-between text-sm text-slate-600 cursor-pointer hover:text-slate-900 transition-colors">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={selectedStock.includes(status)}
                      onChange={() => toggleStock(status)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 w-4 h-4 cursor-pointer"
                    />
                    <span>{status}</span>
                  </div>
                  <span className={`text-[10px] font-bold font-sans px-2 py-0.5 rounded-full border ${badgeColor}`}>
                    {status}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Manufacturers */}
        <div className="space-y-3 pt-3 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Wholesale Partners</h4>
          <div className="flex flex-col gap-2">
            {manufacturers.map(mfr => (
              <label key={mfr} className="flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer hover:text-slate-900 transition-colors">
                <input
                  type="checkbox"
                  checked={selectedMfrs.includes(mfr)}
                  onChange={() => toggleMfr(mfr)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500/20 w-4 h-4 cursor-pointer"
                />
                <span>{mfr}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Informative alert box for B2B wholesale */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3.5 text-xs text-slate-600 leading-relaxed">
          <p className="font-bold text-blue-800 flex items-center gap-1.5 mb-1">
            <AlertCircle className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>MOQ Alert</span>
          </p>
          Products are sold strictly by the pallet/box. Quantities cannot be decreased below the stated Minimum Order Quantity (MOQ).
        </div>
      </aside>

      {/* Main Catalog View */}
      <div className="flex-1 space-y-6">
        <div className="flex justify-between items-center bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
          <div>
            <h3 className="font-bold text-slate-900 text-base">Bulk B2B Procurement Catalog</h3>
            <p className="text-xs text-slate-400 mt-1">
              Showing <strong>{filteredProducts.length}</strong> available wholesale assets. All prices in USD.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-400 bg-slate-50 border border-slate-100 rounded-lg px-2.5 py-1">
            TERM: Net-30 Verified
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-slate-50 border border-slate-100 rounded-2xl py-16 px-4 text-center flex flex-col items-center">
            <Package className="w-12 h-12 text-slate-300 mb-3" />
            <h4 className="font-bold text-slate-700">No Wholesalers Match filters</h4>
            <p className="text-slate-400 text-sm mt-1 max-w-sm">Please refine your search criteria or try resetting your filters on the left panel.</p>
            <button
              onClick={resetFilters}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Products Grid matching layout */
          <div id="catalog-products-grid" className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredProducts.map(prod => {
              const currentQty = getProductQty(prod);
              
              // Calculate Tier Price dynamically using centralized store selector
              const activeTierPrice = getUnitPrice(prod.id, currentQty);

              const isOutOfStock = prod.stockStatus === 'Out of Stock';

              return (
                <div 
                  key={prod.id} 
                  id={`catalog-product-card-${prod.id}`}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row h-fit sm:h-52 relative group"
                >
                  {/* Image container */}
                  <div className="w-full sm:w-44 h-40 sm:h-full shrink-0 relative bg-slate-100">
                    <img
                      src={prod.imageUrl}
                      alt={prod.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* Badge */}
                    <span className={`absolute top-3 left-3 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      prod.stockStatus === 'In Stock' 
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                        : prod.stockStatus === 'Low Stock'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : 'bg-red-50 text-red-700 border-red-200'
                    }`}>
                      {prod.stockStatus}
                    </span>
                  </div>

                  {/* Details block */}
                  <div className="flex-1 p-4 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <div>
                          <h4 className="font-bold text-slate-800 text-sm leading-snug tracking-tight group-hover:text-blue-600 transition-colors">
                            {prod.name}
                          </h4>
                          <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                            SKU: {prod.sku} • MOQ: {prod.moq} Units
                          </span>
                        </div>
                      </div>

                      {/* Tiered Pricing List */}
                      <div className="mt-2 bg-slate-50/70 border border-slate-100 rounded-lg p-2">
                        <span className="text-[9px] font-bold text-slate-400 uppercase font-mono tracking-wider block mb-1">
                          Tiered Wholesaler Pricing:
                        </span>
                        <div className="grid grid-cols-3 gap-1.5 text-center">
                          {prod.priceTiers.map((tier, idx) => {
                            const isTierMatched = currentQty >= tier.minQty && (tier.maxQty === null || currentQty <= tier.maxQty);
                            return (
                              <div 
                                key={idx} 
                                className={`rounded px-1.5 py-0.5 border text-center transition-all ${
                                  isTierMatched 
                                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm font-semibold' 
                                    : 'bg-white border-slate-200/60 text-slate-500'
                                }`}
                              >
                                <div className="text-[8px] font-semibold tracking-tight uppercase leading-none font-mono">
                                  {tier.maxQty === null ? `${tier.minQty}+` : `${tier.minQty}-${tier.maxQty}`}
                                </div>
                                <div className="text-xs font-extrabold mt-0.5 font-sans">
                                  ${tier.price.toFixed(2)}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Bottom row containing action triggers */}
                    <div className="flex items-center justify-between gap-3 pt-1 border-t border-slate-100/60">
                      {/* Quantity Selector with MOQ restriction */}
                      <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden shrink-0">
                        <button
                          onClick={() => adjustQty(prod, -10)}
                          disabled={isOutOfStock || currentQty <= prod.moq}
                          className="px-2 py-1 hover:bg-slate-50 disabled:opacity-30 disabled:hover:bg-transparent text-slate-500 transition-colors cursor-pointer"
                          title={`Decrease by 10 (MOQ constraint: ${prod.moq})`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <input
                          type="text"
                          value={currentQty}
                          disabled={isOutOfStock}
                          onChange={(e) => handleManualQtyChange(prod, e.target.value)}
                          className="w-10 text-center font-bold text-slate-800 text-xs bg-slate-50/50 h-7 border-none focus:outline-none focus:ring-0 focus:bg-white"
                        />
                        <button
                          onClick={() => adjustQty(prod, 10)}
                          disabled={isOutOfStock}
                          className="px-2 py-1 hover:bg-slate-50 disabled:opacity-30 text-slate-500 transition-colors cursor-pointer"
                          title="Increase by 10"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Add Button */}
                      <button
                        id={`add-to-cart-${prod.id}`}
                        disabled={isOutOfStock}
                        onClick={() => handleAddClick(prod)}
                        className={`flex-1 text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-sm cursor-pointer ${
                          isOutOfStock 
                            ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed shadow-none' 
                            : addedAnimation[prod.id]
                            ? 'bg-green-600 text-white shadow-green-600/10'
                            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/10'
                        }`}
                      >
                        {addedAnimation[prod.id] ? (
                          <>
                            <Check className="w-3.5 h-3.5 animate-bounce" />
                            <span>Added to Bulk Cart</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                            <span>Quick Add (${activeTierPrice.toFixed(2)})</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default CatalogView;
