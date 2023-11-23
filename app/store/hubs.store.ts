import {StateCreator} from "zustand";
import {ErrorType, useStore} from "./index";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";

export type UserHub = {
  code: number;
  expirationTime: number;
  role?: UserRole | null;
  attempts?: number;
  isLocked?: boolean;
  hubId?: string;
  devices?: any;
}


export type HubsRecords = Record<string, UserHub>;

type State = {
  error: any;
  hubs?: HubsRecords | any;
  selectedHubId?: string
}

type Actions = {
  getHubs: () => any;
  registerUserHub: (hubId: string, userHub: UserHub) => any;
  checkUserHubExist: (hubId: string) => any;
  removeUserHub: (hubId: string) => any
  getUserHub: (hubId: string) => any;
  updateUserHub: (hubId: string, userHub: UserHub) => any;
  lockUserHub: (hubId: string, userHub: UserHub) => any;
  setAttempts: (hubId: string, userHub: UserHub) => any;
  deleteAttempts: (hubId: string, userHub: UserHub) => any;
  getHubDevices: (hubId: string) => any;
}


export type HubState = State & Actions;

const {
  getHubs,
  registerHub,
  checkUserHubExist,
  updateUserHub,
  getUserHub,
  removeHub
} = useApiService();

export const createHubState: StateCreator<HubState> = (set, get, api) => ({
  hubs: null,
  selectedHub: null,
  error: '',
  getHubDevices: async () => {
    return [];
  },
  getHubs: async () => {
    const {setIsLoading, setError, uid} = useStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        const hubs = await getHubs(uid);
        set(state => {
          state.selectedHubId = state.selectedHubId ? state.selectedHubId : Object.keys(hubs)[0];
          state.hubs = hubs;
          return state;
        });
        return hubs;
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  registerUserHub: async (newHubId: string, userDevice: UserHub) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      // setIsLoading(true);
      if (uid) {
        const onResponse = (data: UserHub, error?: any) => set(state => {
          if (error) {
            setError(error);
            return state;
          }
          let hubs = state.hubs ? state.hubs : {};
          hubs[newHubId] = data;
          state.hubs = hubs;
          state.selectedHubId = newHubId;
          return state;
        });
        await registerHub(uid, newHubId, userDevice, onResponse);
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  checkUserHubExist: async (newHubId: string) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        return await checkUserHubExist(uid, newHubId)
      }
    } catch (error) {
      setError(error);
    } finally {
      setIsLoading(false)
    }
  },
  setAttempts: (hubId: string, userDevice: UserHub) => {
    set(state => {
      state.hubs[hubId] = userDevice;
      return state;
    })
  },
  deleteAttempts: (hubId: string, userDevice: UserHub) => {
    delete userDevice?.attempts;
    set(state => {
      state.hubs[hubId] = userDevice;
      return state;
    })
  },
  updateUserHub: async (hubId: string, userDevice: UserHub) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (hubId && uid) {
        const onResponse = (data: UserHub, error: any) => set(state => {
          if (error) {
            setError(error);
            return state;
          }
          state.hubs[hubId] = data;
          console.log('updateUserDevice state', data);
          return state;
        });
        await updateUserHub(uid, hubId, userDevice, onResponse);
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  lockUserHub: async (hubId: string, userDevice: UserHub) => {
    await get().updateUserHub(hubId, userDevice);
  },
  getUserHub: async (hubId: string) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (hubId && uid) {
        const userDevice: UserHub = await getUserHub(uid, hubId);
        set(state => {
          state.hubs[hubId] = userDevice;
          return state;
        })
        return userDevice;
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
  removeUserHub: async (hubId: string) => {
    const {setIsLoading, uid, setError} = useStore.getState();
    try {
      setIsLoading(true);
      if (uid) {
        await removeHub(uid, hubId);
        await get().getHubs();
      }
    } catch (error) {
      setError(error)
    } finally {
      setIsLoading(false);
    }
  },
});



