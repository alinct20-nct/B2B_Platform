import { create } from 'zustand';
import { Supplier, Order, TeamMember, Warehouse, CorpDocument, RFQ } from '../../shared/types';
import { 
  INITIAL_SUPPLIERS, 
  INITIAL_ORDERS, 
  INITIAL_TEAM, 
  INITIAL_WAREHOUSES, 
  INITIAL_DOCUMENTS 
} from '../../shared/data';

interface CommercialState {
  suppliers: Supplier[];
  orders: Order[];
  team: TeamMember[];
  warehouses: Warehouse[];
  documents: CorpDocument[];
  rfqs: RFQ[];
  addSupplier: (sup: Omit<Supplier, 'id'>) => void;
  addOrder: (order: Order) => void;
  addTeamMember: (member: Omit<TeamMember, 'id'>) => void;
  addWarehouse: (wh: Omit<Warehouse, 'id'>) => void;
  addDocument: (doc: Omit<CorpDocument, 'id'>) => void;
  removeDocument: (id: string) => void;
  addRFQ: (rfq: RFQ) => void;
}

export const useCommercialStore = create<CommercialState>((set) => ({
  suppliers: INITIAL_SUPPLIERS,
  orders: INITIAL_ORDERS,
  team: INITIAL_TEAM,
  warehouses: INITIAL_WAREHOUSES,
  documents: INITIAL_DOCUMENTS,
  rfqs: [],
  addSupplier: (newSup) => set((state) => {
    const newId = `sup-${state.suppliers.length + 1}`;
    return { suppliers: [...state.suppliers, { id: newId, ...newSup }] };
  }),
  addOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
  addTeamMember: (newMember) => set((state) => {
    const newId = `team-${state.team.length + 1}`;
    return { team: [...state.team, { id: newId, ...newMember }] };
  }),
  addWarehouse: (newWh) => set((state) => {
    const newId = `wh-${state.warehouses.length + 1}`;
    return { warehouses: [...state.warehouses, { id: newId, ...newWh }] };
  }),
  addDocument: (newDoc) => set((state) => {
    const newId = `doc-${state.documents.length + 1}`;
    return { documents: [...state.documents, { id: newId, ...newDoc }] };
  }),
  removeDocument: (id) => set((state) => ({
    documents: state.documents.filter((doc) => doc.id !== id)
  })),
  addRFQ: (newRfq) => set((state) => ({ rfqs: [newRfq, ...state.rfqs] }))
}));
