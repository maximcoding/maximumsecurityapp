import {StateCreator} from "zustand/esm";

export const apiStore: StateCreator<any> = (set, get, api) => ({
  zones: [],
  setZones: async (zones: any[]) => {
    set({zones});
  },
  setLoaded: (isLoaded: boolean) => {
    set({isLoaded});
  },
  clear: () => {
    set({isLoaded: false});
  }
});
