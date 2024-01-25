import {StateCreator} from "zustand";
import {ErrorType, useStore} from "./index";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import {Zone} from "../types/zone";
import {defaultPartition, SystemParamPartition} from "../types/systemParams";
import {ImageData} from "../types/imageData";
import {Alert} from "react-native";

export type HubUnit = {
  id?: string;
  code: number;
  expirationTime: number;
  role?: UserRole | null;
  name?: string;
  attempts?: number;
  isLocked?: boolean;
}

export type HubsRecords = Record<string, HubUnit>;

type State = {
  error: any;
  hubs?: HubUnit[];
  partitions: SystemParamPartition[];
  selectedHubId?: string;
  selectedHubName?: string;
  zones?: Zone[];
  scannedItems?: string[];
  scannedQR: any;
}

type Actions = {
  registerHubDevice: (hubDeviceId: string, hub: HubUnit, hubName?: string, onSuccess?: any) => Promise<any>;
  checkHubDeviceExist: (hubId: string) => any;
  removeHubDevice: (id: string) => any;
  removePartition: (id: string) => any;
  addPartition: (partition?: SystemParamPartition) => any;
  // uploadDeviceImage: (zone: Zone, imageData: ImageData) => any;
  updatePartition: (partition?: SystemParamPartition) => any;
  getHubDevice: (hubId: string) => any;
  updateHubDevice: (hubId: string, hub: HubUnit) => any;
  lockHubDevice: (hubId: string, hub: HubUnit) => any;
  setAttempts: (hubId: string, hub: HubUnit) => any;
  deleteAttempts: (hubId: string, hub: HubUnit) => any;
  selectHub: (hubId: string) => void;
  loadHubs: (uid: string) => any;
  loadPartitions: () => Promise<any>;
  loadZones: () => Promise<Zone[]>;
  resetDevices: () => void;
  setScannedItems: (scannedItems: string[]) => void;
  resetScannedProducts: () => void;
  setScannedQR: (value: string) => void
}

export type DevicesState = State & Actions;

const InitialState: State = {
  scannedQR: null,
  hubs: null,
  zones: [],
  partitions: [],
  selectedHubId: null,
  selectedHubName: null,
  error: '',
  scannedItems: []
};

const {
  getDevices,
  registerDevice,
  checkHubDeviceExist,
  updateHubDevice,
  getDevice,
  removeHubDevice,
  deletePartition,
  getPartitions,
  getZones,
  addPartition,
  updatePartition,
  getDeviceInfo,
  uploadDeviceImage
} = useApiService();

export const createDevicesState: StateCreator<DevicesState> = (set, get, api) => ({
  ...InitialState,
  loadZones: async () => {
    const {setIsLoading, setError, selectedHubId} = useStore.getState();
    try {
      setIsLoading(true);
      const zones = selectedHubId ? await getZones(selectedHubId) : [];
      set(state => {
        state.zones = zones;
        return state;
      });
      return zones;
    } catch (e) {
      setError(e);
    } finally {
      setIsLoading(false);
    }
  },
  loadHubs: async (uid: string) => {
    const {setIsLoading, setError, selectedHubId} = useStore.getState();
    try {
      setIsLoading(true);
      const hubs: HubUnit[] = await getDevices(uid);
      set(state => {
        state.hubs = hubs;
        return state;
      });
      get().selectHub(selectedHubId || hubs[0].id);
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  loadPartitions: async () => {
    const {setIsLoading, setError, selectedHubId} = useStore.getState();
    try {
      setIsLoading(true);
      const partitions = selectedHubId ? await getPartitions(selectedHubId) : [];
      set(state => {
        state.partitions = partitions;
        return state;
      });
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  selectHub: async (hubId: string) => {
    const {setError} = useStore.getState();
    const selectedHubId = hubId || get().hubs[0]?.id;
    try {
      const selectedHubName = await getDeviceInfo(selectedHubId);
      set(state => {
        state.selectedHubName = selectedHubName;
        state.selectedHubId = selectedHubId;
        return state;
      });
    } catch (error) {
      if (error.code.includes(ErrorType.PermissionDenied)) {
        setError({code: ErrorType.PermissionDenied, message: ''});
      }
    }
  },
  registerHubDevice: async (newHubId: string, hub: HubUnit, hubName: string, onSuccess: any) => {
    const {setIsLoading, uid, setError, hubs} = useStore.getState();
    try {
      setIsLoading(true);
      if (uid && newHubId && hub) {
        const onResponse = (data: HubUnit, error?: any) => {
          let updatedHubs = hubs?.length ? [...hubs] : [];
          updatedHubs.push({id: newHubId, ...hub});
          set(state => {
            state.hubs = updatedHubs;
            if (error) {
              setError(error);
              return state;
            }
            return state;
          });
          get().selectHub(newHubId);
        };
        try {
          await registerDevice(uid, newHubId, hub, hubName, onResponse);
        } catch (e) {
          setError(e);
          return;
        }
        // create first default Partitions
        await get().addPartition();
        onSuccess();
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  checkHubDeviceExist: async (newHubId: string) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        return await checkHubDeviceExist(uid, newHubId)
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false)
    }
  },
  setAttempts: (hubId: string, hub: HubUnit) => {
    set(state => {
      state.hubs[hubId] = hub;
      return state;
    })
  },
  deleteAttempts: (hubId: string, hub: HubUnit) => {
    delete hub?.attempts;
    set(state => {
      state.hubs[hubId] = hub;
      return state;
    })
  },
  updateHubDevice: async (hubId: string, hub: HubUnit) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (hubId && uid) {
        const onResponse = (data: HubUnit, error: any) => set(state => {
          if (error) {
            setError(error);
            return state;
          }
          state.hubs[hubId] = data;
          return state;
        });
        await updateHubDevice(uid, hubId, hub, onResponse);
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  lockHubDevice: async (hubId: string, hub: HubUnit) => {
    await get().updateHubDevice(hubId, hub);
  },
  getHubDevice: async (hubId: string) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (hubId && uid) {
        const hub: HubUnit = await getDevice(uid, hubId);
        set(state => {
          state.hubs[hubId] = hub;
          return state;
        })
        return hub;
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  removeHubDevice: async (hubId: string) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      await removeHubDevice(uid, hubId);
      await get().loadHubs(uid);
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  removePartition: async (partitionId: string) => {
    const {setError, selectedHubId, partitions, setIsLoading} = useStore.getState();
    try {
      setIsLoading(true)
      await deletePartition(selectedHubId, partitionId);
      const updatedPartitions = partitions.filter(obj => obj.id !== partitionId);
      set(state => {
        state.partitions = updatedPartitions;
        return state;
      })
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false)
    }
  },
  updatePartition: async (partition?: SystemParamPartition) => {
    const {setError, selectedHubId, setIsLoading} = useStore.getState();
    try {
      setIsLoading(true)
      const updated = await updatePartition(selectedHubId, partition);
      await get().loadPartitions();
      return updated;
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false)
    }
  },
  addPartition: async (partition?: SystemParamPartition) => {
    const {setError, selectedHubId, partitions} = useStore.getState();
    try {
      const added = await addPartition(selectedHubId, partition);
      const updatedPartitions = [...partitions, added];
      set(state => {
        state.partitions = updatedPartitions;
        return state;
      })
      return updatedPartitions;
    } catch (error) {
      setError(error)
    } finally {
    }
  },
  setScannedItems: (scannedItems: any[]) => {
    set(state => {
      state.scannedItems = scannedItems;
      return state;
    });
  },
  setScannedQR: (scannedQR) => {
    set(state => {
      state.scannedQR = scannedQR;
      return state;
    })
  },
  resetScannedProducts: () => {
    set(state => {
      state.scannedItems = [];
      return state;
    });
  },
  resetDevices: () => set(InitialState),
});



