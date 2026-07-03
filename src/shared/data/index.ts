import { Product, Supplier, Order, TeamMember, Warehouse, CorpDocument } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Premium Wireless Headset Model X',
    sku: 'WH-X-500',
    moq: 50,
    priceTiers: [
      { minQty: 50, maxQty: 100, price: 12.00 },
      { minQty: 101, maxQty: 500, price: 10.50 },
      { minQty: 501, maxQty: null, price: 9.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stockStatus: 'In Stock',
    manufacturer: 'Tech Solutions',
    weightPerUnit: 0.3
  },
  {
    id: 'prod-2',
    name: 'Premium Wireless Headset Model Y',
    sku: 'WH-Y-501',
    moq: 50,
    priceTiers: [
      { minQty: 50, maxQty: 100, price: 15.00 },
      { minQty: 101, maxQty: 500, price: 13.00 },
      { minQty: 501, maxQty: null, price: 11.50 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stockStatus: 'In Stock',
    manufacturer: 'Tech Solutions',
    weightPerUnit: 0.35
  },
  {
    id: 'prod-3',
    name: 'Industrial Server Rack, 42U',
    sku: 'SR-42U-001',
    moq: 2,
    priceTiers: [
      { minQty: 2, maxQty: 5, price: 1450.00 },
      { minQty: 6, maxQty: 10, price: 1350.00 },
      { minQty: 11, maxQty: null, price: 1250.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stockStatus: 'In Stock',
    manufacturer: 'Acme Corp',
    weightPerUnit: 120.0
  },
  {
    id: 'prod-4',
    name: 'Pallet of A4 Paper, 500 Reams',
    sku: 'PAPER-A4-500P',
    moq: 1,
    priceTiers: [
      { minQty: 1, maxQty: 3, price: 1200.00 },
      { minQty: 4, maxQty: 9, price: 1100.00 },
      { minQty: 10, maxQty: null, price: 1000.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&auto=format&fit=crop&q=60',
    category: 'Office Supplies',
    stockStatus: 'In Stock',
    manufacturer: 'OmniBrands',
    weightPerUnit: 200.0
  },
  {
    id: 'prod-5',
    name: 'Enterprise Business Laptop L15',
    sku: 'LAP-L15-ENT',
    moq: 10,
    priceTiers: [
      { minQty: 10, maxQty: 49, price: 920.00 },
      { minQty: 50, maxQty: 199, price: 870.00 },
      { minQty: 200, maxQty: null, price: 820.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1496181130204-755241544e35?w=400&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stockStatus: 'In Stock',
    manufacturer: 'Global Source',
    weightPerUnit: 1.8
  },
  {
    id: 'prod-6',
    name: 'Pro Ultra-Wide 34" Monitor',
    sku: 'MON-UW34-PRO',
    moq: 5,
    priceTiers: [
      { minQty: 5, maxQty: 19, price: 420.00 },
      { minQty: 20, maxQty: 99, price: 380.00 },
      { minQty: 100, maxQty: null, price: 350.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop&q=60',
    category: 'Electronics',
    stockStatus: 'Low Stock',
    manufacturer: 'Tech Solutions',
    weightPerUnit: 8.5
  },
  {
    id: 'prod-7',
    name: 'Ergonomic Mesh Task Chair',
    sku: 'CHR-MSH-ERG',
    moq: 20,
    priceTiers: [
      { minQty: 20, maxQty: 99, price: 180.00 },
      { minQty: 100, maxQty: 499, price: 160.00 },
      { minQty: 500, maxQty: null, price: 140.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=400&auto=format&fit=crop&q=60',
    category: 'Office Supplies',
    stockStatus: 'In Stock',
    manufacturer: 'Acme Corp',
    weightPerUnit: 15.0
  },
  {
    id: 'prod-8',
    name: 'Solid Oak Modular Workstation',
    sku: 'DSK-OAK-MOD',
    moq: 5,
    priceTiers: [
      { minQty: 5, maxQty: 14, price: 540.00 },
      { minQty: 15, maxQty: 49, price: 490.00 },
      { minQty: 50, maxQty: null, price: 450.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=400&auto=format&fit=crop&q=60',
    category: 'Office Supplies',
    stockStatus: 'In Stock',
    manufacturer: 'Acme Corp',
    weightPerUnit: 45.0
  },
  {
    id: 'prod-9',
    name: 'High-Volume Office Laser Jet',
    sku: 'PRN-LJ9000-HV',
    moq: 2,
    priceTiers: [
      { minQty: 2, maxQty: 5, price: 950.00 },
      { minQty: 6, maxQty: 19, price: 880.00 },
      { minQty: 20, maxQty: null, price: 810.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?w=400&auto=format&fit=crop&q=60',
    category: 'Hardware',
    stockStatus: 'Low Stock',
    manufacturer: 'OmniBrands',
    weightPerUnit: 32.0
  },
  {
    id: 'prod-10',
    name: 'Corporate Branding Polo Shirts',
    sku: 'APP-POLO-CORP',
    moq: 100,
    priceTiers: [
      { minQty: 100, maxQty: 499, price: 12.50 },
      { minQty: 500, maxQty: 1999, price: 10.00 },
      { minQty: 2000, maxQty: null, price: 8.50 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&auto=format&fit=crop&q=60',
    category: 'Apparel',
    stockStatus: 'In Stock',
    manufacturer: 'OmniBrands',
    weightPerUnit: 0.2
  },
  {
    id: 'prod-11',
    name: 'Enterprise Firewall Hardware Box',
    sku: 'NET-FW-ENT5',
    moq: 2,
    priceTiers: [
      { minQty: 2, maxQty: 4, price: 2100.00 },
      { minQty: 5, maxQty: 19, price: 1950.00 },
      { minQty: 20, maxQty: null, price: 1800.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop&q=60',
    category: 'Hardware',
    stockStatus: 'In Stock',
    manufacturer: 'Tech Solutions',
    weightPerUnit: 4.2
  },
  {
    id: 'prod-12',
    name: 'Heavy Duty Steel Warehouse Racks',
    sku: 'ST-RACK-HD',
    moq: 5,
    priceTiers: [
      { minQty: 5, maxQty: 14, price: 340.00 },
      { minQty: 15, maxQty: 49, price: 310.00 },
      { minQty: 50, maxQty: null, price: 280.00 }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop&q=60',
    category: 'Hardware',
    stockStatus: 'Out of Stock',
    manufacturer: 'Global Source',
    weightPerUnit: 95.0
  }
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  {
    id: 'sup-1',
    name: 'Acme Components',
    category: 'Electronics',
    riskLevel: 'Low',
    leadTime: '14 Days',
    performanceScore: 92,
    stars: 5,
    activeOrders: 4,
    reliability: 98,
    qualityRate: 99,
    complianceRate: 100
  },
  {
    id: 'sup-2',
    name: 'Global Logistics Solutions',
    category: 'Logistics',
    riskLevel: 'Medium',
    leadTime: '5-7 Days',
    performanceScore: 78,
    stars: 4,
    activeOrders: 8,
    reliability: 89,
    qualityRate: 91,
    complianceRate: 94
  },
  {
    id: 'sup-3',
    name: 'TechFab Industries',
    category: 'Manufacturing',
    riskLevel: 'High',
    leadTime: '30+ Days',
    performanceScore: 65,
    stars: 3,
    activeOrders: 1,
    reliability: 72,
    qualityRate: 85,
    complianceRate: 88
  },
  {
    id: 'sup-4',
    name: 'Precision Parts Co.',
    category: 'Hardware',
    riskLevel: 'Low',
    leadTime: '10 Days',
    performanceScore: 95,
    stars: 5,
    activeOrders: 5,
    reliability: 99,
    qualityRate: 98,
    complianceRate: 97
  },
  {
    id: 'sup-5',
    name: 'OmniSource',
    category: 'Raw Materials',
    riskLevel: 'Medium',
    leadTime: '21 Days',
    performanceScore: 81,
    stars: 4,
    activeOrders: 2,
    reliability: 84,
    qualityRate: 92,
    complianceRate: 95
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-24567-A',
    date: 'Jun 28, 2026',
    supplier: 'TechComponents Ltd.',
    total: 12500.00,
    status: 'In Transit',
    items: '10x Industrial Server Racks, 42U',
    trackingSteps: [
      {
        title: 'Processing',
        time: 'Jun 28, 10:00 AM',
        status: 'completed',
        description: 'Order confirmed and corporate credit line pre-authorized.'
      },
      {
        title: 'Dispatched',
        time: 'Jun 29, 2:30 PM',
        status: 'completed',
        description: 'Shipped via DHL Express. Bill of Lading BL-48293-C.'
      },
      {
        title: 'Customs Clearance',
        time: 'Jun 30, 9:15 AM',
        status: 'current',
        description: 'Customs paperwork uploaded. Under active terminal review.'
      },
      {
        title: 'Arrived',
        time: 'Estimated Jul 03',
        status: 'upcoming',
        description: 'Final delivery destination scheduled at Warehouse A (Seattle).'
      }
    ]
  },
  {
    id: 'ORD-24566-B',
    date: 'Jun 24, 2026',
    supplier: 'SteelWorks Inc.',
    total: 45200.50,
    status: 'Pending',
    items: '40x Heavy Duty Steel Warehouse Racks',
    trackingSteps: [
      {
        title: 'Processing',
        time: 'Jun 24, 09:15 AM',
        status: 'current',
        description: 'Pending secondary finance sign-off for amount exceeding $40,000.'
      },
      {
        title: 'Dispatched',
        time: 'Awaiting Dispatch',
        status: 'upcoming',
        description: 'To be shipped via Freight Logistics Inc.'
      },
      {
        title: 'Customs Clearance',
        time: 'Awaiting Arrival',
        status: 'upcoming',
        description: 'Paperwork pre-filed.'
      },
      {
        title: 'Arrived',
        time: 'Awaiting Arrival',
        status: 'upcoming',
        description: 'Scheduled for Warehouse B (East Coast).'
      }
    ]
  },
  {
    id: 'ORD-24565-C',
    date: 'Jun 22, 2026',
    supplier: 'OfficeSupplies Co.',
    total: 3150.75,
    status: 'Delivered',
    items: '150x Ergonomic Mesh Task Chairs',
    trackingSteps: [
      {
        title: 'Processing',
        time: 'Jun 22, 08:30 AM',
        status: 'completed',
        description: 'Order matched and verified.'
      },
      {
        title: 'Dispatched',
        time: 'Jun 22, 11:45 AM',
        status: 'completed',
        description: 'Dispatched via local carrier van.'
      },
      {
        title: 'Customs Clearance',
        time: 'N/A - Local Shipping',
        status: 'completed',
        description: 'Domestic dispatch, custom check bypassed.'
      },
      {
        title: 'Arrived',
        time: 'Jun 23, 03:00 PM',
        status: 'completed',
        description: 'Received & signed by loading dock lead. Goods inspected.'
      }
    ]
  }
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@apexwholesale.com',
    role: 'Finance Approver',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60'
  },
  {
    id: 'team-2',
    name: 'Michael Chen',
    email: 'michael.chen@apexwholesale.com',
    role: 'Purchaser',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60'
  },
  {
    id: 'team-3',
    name: 'Emily Davis',
    email: 'emily.davis@apexwholesale.com',
    role: 'Viewer',
    status: 'Pending Invite',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=60'
  },
  {
    id: 'team-4',
    name: 'David Lee',
    email: 'david.lee@apexwholesale.com',
    role: 'Purchaser',
    status: 'Active',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60'
  }
];

export const INITIAL_WAREHOUSES: Warehouse[] = [
  {
    id: 'wh-1',
    name: 'East Coast Distribution Center',
    address: '100 Industrial Blvd, Edison, NJ 08837',
    dockNotes: 'Standard height dock, requires 48h notice, open 6AM - 6PM',
    deliveryHours: 'Mon - Fri, 6AM - 6PM'
  },
  {
    id: 'wh-2',
    name: 'West Coast Hub',
    address: '200 Logistics Way, Oakland, CA 94607',
    dockNotes: 'Direct rail spur, requires 24h carrier arrival notice.',
    deliveryHours: 'Mon - Fri, 8AM - 8PM'
  },
  {
    id: 'wh-3',
    name: 'Midwest Distribution Center',
    address: '300 Supply Chain Rd, Chicago, IL 60609',
    dockNotes: 'Dock numbers 4-10, scheduling via scheduling portal.',
    deliveryHours: 'Mon - Sat, 7AM - 7PM'
  }
];

export const INITIAL_DOCUMENTS: CorpDocument[] = [
  {
    id: 'doc-1',
    name: 'Apex_Business_License_2026.pdf',
    type: 'Business License',
    uploadDate: 'Jan 15, 2026',
    size: '2.4 MB'
  },
  {
    id: 'doc-2',
    name: 'Tax_Exemption_Cert_2026.pdf',
    type: 'Tax Exemption Certificate',
    uploadDate: 'Jan 16, 2026',
    size: '1.1 MB'
  },
  {
    id: 'doc-3',
    name: 'Articles_Inc.pdf',
    type: 'Articles of Incorporation',
    uploadDate: 'Jan 15, 2026',
    size: '4.8 MB'
  }
];
