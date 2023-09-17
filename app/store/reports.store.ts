import {StateCreator} from "zustand/esm";

export const ReportsStore: StateCreator<any> = set => ({
  isLoaded: false,
  reports: [],
  setReports: (reports: any[]) => {
    set({reports});
  },
  setLoaded: (isLoaded: boolean) => {
    set({isLoaded});
  },
  clear: () => {
    set({isLoaded: false});
  }
});
