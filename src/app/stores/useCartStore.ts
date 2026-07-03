import { create } from 'zustand';
import { Product, CartItem } from '../../shared/types';
import { INITIAL_PRODUCTS } from '../../shared/data';

interface CartState {
  cart: CartItem[];
  availableCredit: number;
  totalCreditLimit: number;
  addToCart: (product: Product, quantity: number) => void;
  updateQty: (productId: string, qty: number) => void;
  removeItem: (productId: string) => void;
  reorderAll: () => void;
  placeOrder: (finalTotal: number, isCreditUsed: boolean) => void;
  resetCart: () => void;
  
  // B2B Centralized Math Selectors
  getUnitPrice: (productId: string, quantity: number) => number;
  getSubtotal: () => number;
  getTotalWeight: () => number;
  getEstimatedVolume: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [
    {
      product: INITIAL_PRODUCTS[2], // Industrial Server Rack
      quantity: 10
    },
    {
      product: INITIAL_PRODUCTS[3], // Pallet of A4 Paper
      quantity: 5
    }
  ],
  availableCredit: 24300,
  totalCreditLimit: 50000,
  addToCart: (product, quantity) => set((state) => {
    const existing = state.cart.find((item) => item.product.id === product.id);
    const validatedQty = Math.max(product.moq, quantity);
    
    if (existing) {
      return {
        cart: state.cart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      };
    } else {
      return { cart: [...state.cart, { product, quantity: validatedQty }] };
    }
  }),
  updateQty: (productId, qty) => set((state) => ({
    cart: state.cart.map((item) =>
      item.product.id === productId 
        ? { ...item, quantity: Math.max(item.product.moq, qty) } 
        : item
    )
  })),
  removeItem: (productId) => set((state) => ({
    cart: state.cart.filter((item) => item.product.id !== productId)
  })),
  reorderAll: () => set((state) => {
    const serverRack = INITIAL_PRODUCTS[2];
    const paper = INITIAL_PRODUCTS[3];
    const laptop = INITIAL_PRODUCTS[4];

    const updatedCart = [...state.cart];
    const addOrUpdate = (product: Product, qty: number) => {
      const idx = updatedCart.findIndex(item => item.product.id === product.id);
      const validatedQty = Math.max(product.moq, qty);
      
      if (idx !== -1) {
        updatedCart[idx] = { ...updatedCart[idx], quantity: updatedCart[idx].quantity + qty };
      } else {
        updatedCart.push({ product, quantity: validatedQty });
      }
    };

    addOrUpdate(serverRack, 10);
    addOrUpdate(paper, 5);
    addOrUpdate(laptop, 10);

    return { cart: updatedCart };
  }),
  placeOrder: (finalTotal, isCreditUsed) => set((state) => ({
    availableCredit: isCreditUsed ? Math.max(0, state.availableCredit - finalTotal) : state.availableCredit,
    cart: []
  })),
  resetCart: () => set({ cart: [] }),

  // B2B Dynamic Selectors
  getUnitPrice: (productId, quantity) => {
    const product = INITIAL_PRODUCTS.find((p) => p.id === productId);
    if (!product) return 0;
    
    // Fallback if priceTiers is empty
    if (!product.priceTiers || product.priceTiers.length === 0) return 0;
    
    let activePrice = product.priceTiers[0].price;
    product.priceTiers.forEach((tier) => {
      if (quantity >= tier.minQty) {
        activePrice = tier.price;
      }
    });
    return activePrice;
  },
  getSubtotal: () => {
    const state = get();
    return state.cart.reduce((sum, item) => {
      const unitPrice = state.getUnitPrice(item.product.id, item.quantity);
      return sum + unitPrice * item.quantity;
    }, 0);
  },
  getTotalWeight: () => {
    return get().cart.reduce((sum, item) => sum + item.product.weightPerUnit * item.quantity, 0);
  },
  getEstimatedVolume: () => {
    const totalWeight = get().getTotalWeight();
    return Math.round((totalWeight / 100) * 1.2 * 10) / 10;
  }
}));

