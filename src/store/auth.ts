import { create } from "zustand";

export const usePackageData = create<any>((set) => ({
  packageData: null,
  setPackageData: (value) => set((state) => ({ packageData: value })),
}));
