import {StateCreator} from "zustand";
import {useStore} from "./index";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import {Zone} from "../types/zone";

export type HubUnit = {
  id?: string;
  code: number;
  expirationTime: number;
  role?: UserRole | null;
  attempts?: number;
  isLocked?: boolean;
}

export type HubsRecords = Record<string, HubUnit>;

type State = {
  error: any;
  hubs?: HubUnit[];
  partitions: any;
  selectedHubId?: string;
  selectedHubName?: string;
  zones?: Zone[];
}

type Actions = {
  registerHubDevice: (hubDeviceId: string, hub: HubUnit, hubName?: string, onSuccess?: any) => any;
  checkHubDeviceExist: (hubId: string) => any;
  removeHubDevice: (id: string) => any;
  removePartition: (id: string) => any;
  getHubDevice: (hubId: string) => any;
  updateHubDevice: (hubId: string, hub: HubUnit) => any;
  lockHubDevice: (hubId: string, hub: HubUnit) => any;
  setAttempts: (hubId: string, hub: HubUnit) => any;
  deleteAttempts: (hubId: string, hub: HubUnit) => any;
  selectHub: (hubId: string) => void;
  loadHubs: (uid: string) => any;
  loadPartitions: () => Promise<any>;
  loadZones: () => Promise<Zone[]>;
}


export type DevicesState = State & Actions;

const {
  getDevices,
  registerDevice,
  checkHubDeviceExist,
  updateHubDevice,
  getDevice,
  removeHubDevice,
  removePartition,
  getPartitions,
  getZones,
  getDeviceInfo
} = useApiService();

export const createDevicesState: StateCreator<DevicesState> = (set, get, api) => ({
  hubs: null,
  zones: null,
  selectedHub: null,
  partitions: null,
  error: '',
  loadZones: async () => {
    const {setIsLoading, setError} = useStore.getState();
    setIsLoading(true);
    try {
      const zones = await getZones(get().selectedHubId);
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
    const {setIsLoading, setError} = useStore.getState();
    try {
      setIsLoading(true);
      const hubs: HubUnit[] = await getDevices(uid);
      const selectedHub = hubs.find(hub => hub.id === get()?.selectedHubId);
      get().selectHub(selectedHub?.id);
      set(state => {
        state.hubs = hubs;
        return state;
      });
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
      const partitions = await getPartitions(selectedHubId);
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
    const {hubs} = useStore.getState();
    const defaultHubId = hubs[0]?.id;
    const selectedHubId = hubId || defaultHubId;
    const selectedHubName = await getDeviceInfo(selectedHubId);
    set(state => {
      state.selectedHubName = selectedHubName;
      state.selectedHubId = selectedHubId;
      return state;
    });
  },
  registerHubDevice: async (newHubId: string, hub: HubUnit, hubName: string, onSuccess: any) => {
    const {setIsLoading, uid, setError, hubs} = useStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        const onResponse = (data: HubUnit, error?: any) => {
          const updatedHubs = hubs || [];
          updatedHubs.push({id: newHubId, ...data});
          get().selectHub(newHubId);
          set(state => {
            state.hubs = updatedHubs;
            if (error) {
              setError(error);
              return state;
            }
            return state;
          });

        };
        await registerDevice(uid, newHubId, hub, hubName, onResponse);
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
  removePartition: async (id: string) => {
    const {setIsLoading, uid, setError, selectedHubId} = useStore.getState();
    try {
      setIsLoading(true);
      await removePartition(selectedHubId, id);
      await get().loadHubs(uid);
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
});



