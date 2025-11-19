import { create } from "zustand";

export const usePackageData = create<any>((set) => ({
  packageData: null,
  setPackageData: (value) => set((state) => ({ packageData: value })),
}));

export const useUserData = create<any>((set) => ({
  userRole: null,
  setUserRole: (value) => set((state) => ({ userRole: value })),
}));
