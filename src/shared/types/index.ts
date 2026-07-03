export interface PriceTier {
  minQty: number;
  maxQty: number | null; // null for "+" (e.g. 501+)
  price: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  moq: number;
  priceTiers: PriceTier[];
  imageUrl: string;
  category: 'Electronics' | 'Office Supplies' | 'Apparel' | 'Hardware';
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  manufacturer: 'Acme Corp' | 'Global Source' | 'Tech Solutions' | 'OmniBrands';
  weightPerUnit: number; // in kg
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  riskLevel: 'Low' | 'Medium' | 'High';
  leadTime: string;
  performanceScore: number; // 0 to 100
  stars: number; // 1 to 5
  activeOrders: number;
  reliability: number; // %
  qualityRate: number; // %
  complianceRate: number; // %
}

export interface TrackingStep {
  title: string;
  time: string;
  status: 'completed' | 'current' | 'upcoming';
  description: string;
}

export interface Order {
  id: string;
  date: string;
  supplier: string;
  total: number;
  status: 'In Transit' | 'Pending' | 'Delivered' | 'Shipped';
  items: string;
  trackingSteps: TrackingStep[];
  warehouse?: string;
  loadingDock?: string;
  deliveryInstructions?: string;
  trackingNumber?: string;
  customsStatus?: string;
  vesselName?: string;
  estimatedArrival?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'Finance Approver' | 'Purchaser' | 'Viewer';
  status: 'Active' | 'Pending Invite';
  avatarUrl?: string;
}

export interface Warehouse {
  id: string;
  name: string;
  address: string;
  dockNotes: string;
  deliveryHours: string;
}

export interface CorpDocument {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
}

export interface RFQ {
  id: string;
  date: string;
  items: string;
  targetBudget: number;
  deliveryDate: string;
  logisticalNotes: string;
  status: 'Awaiting Approval' | 'Approved' | 'Response Received';
}
