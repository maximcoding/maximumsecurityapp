import {StateCreator} from "zustand/esm";

export const ZonesStore: StateCreator<any> = set => ({
  isLoaded: false,
  zones: [],
  setZones: (zones: any[]) => {
    set({zones});
  },
  setLoaded: (isLoaded: boolean) => {
    set({isLoaded});
  },
  clear: () => {
    set({isLoaded: false});
  }
});
