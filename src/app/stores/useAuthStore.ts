import { create } from 'zustand';

interface AuthState {
  isLoggedIn: boolean;
  userName: string;
  userRole: string;
  currentEntity: string;
  userEmail: string;
  activeScreen: string;
  searchVal: string;
  isMobileSidebarOpen: boolean;
  login: (profile?: { companyName: string; email: string }) => void;
  logout: () => void;
  setCurrentEntity: (entity: string) => void;
  setActiveScreen: (screen: string) => void;
  setSearchVal: (val: string) => void;
  setMobileSidebarOpen: (open: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: true, // true by default so the preview loads the dashboard immediately
  userName: 'Sarah Jenkins',
  userRole: 'Procurement Lead',
  currentEntity: 'Acme Corp. - US Division',
  userEmail: 'aliashraf.intercom@gmail.com',
  activeScreen: 'dashboard',
  searchVal: '',
  isMobileSidebarOpen: false,
  login: (profile) => set({
    isLoggedIn: true,
    userName: 'Sarah Jenkins',
    userRole: 'Procurement Lead',
    currentEntity: profile?.companyName || 'Apex Wholesale Solutions LLC',
    userEmail: profile?.email || 'aliashraf.intercom@gmail.com',
    activeScreen: 'dashboard',
    searchVal: '',
    isMobileSidebarOpen: false,
  }),
  logout: () => set({ isLoggedIn: false }),
  setCurrentEntity: (entity) => set({ currentEntity: entity }),
  setActiveScreen: (screen) => set({ activeScreen: screen, isMobileSidebarOpen: false }),
  setSearchVal: (val) => set({ searchVal: val }),
  setMobileSidebarOpen: (open) => set({ isMobileSidebarOpen: open }),
}));

