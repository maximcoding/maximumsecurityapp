import {StateCreator} from "zustand";
import {useStore} from "./app.store";
import {useApiService} from "../services/api.service";
import {UserRole} from "../types";
import {Zone} from "../types/zone";
import {SystemParamPartition} from "../types/systemParams";
import {ShabbatStatusEnum} from "../screens/Hubs/ZoneFeatures/ShabbatStatusModal.tsx";
import {SirenWireless} from "../types/sirens.ts";
import {goBack} from "../navigators";

export type UserAcl = {
    code: number;
    expirationTime: number;
    role?: UserRole | null;
}

export type HubUnit = {
    id?: string;
    code: number;
    expirationTime: number;
    role?: UserRole | null;
    name?: string;
    attempts?: number;
    isLocked?: boolean;
    status: {
        disconnRep: number;
        disconnTS: number;
    }
}

export type HubsRecords = Record<string, HubUnit>;

export interface DeviceUser {
    email: string;
    deviceInfo: { role: UserRole };
}

type State = {
    error: any;
    hubs?: HubUnit[];
    shabbatStatus: ShabbatStatusEnum;
    partitions: SystemParamPartition[];
    selectedHubId?: string;
    selectedHubName?: string;
    zones?: Zone[];
    sirens: SirenWireless[];
    scannedItems?: string[];
    scannedQR: any;
    deviceUIds: Record<number, number[]>;
    deviceUsers: Record<number, Record<number, DeviceUser>>;
    isRoomsViewGrid: boolean;
}

type Actions = {
    registerHubDevice: (hubDeviceId: string, hub: HubUnit, hubName?: string, userUID?: string, onSuccess?: any) => Promise<any>;
    updateHubName: (hubId: string, hubName: string) => any;
    checkHubDeviceExist: (hubId: string) => any;
    removeHubDevice: (id: string) => any;
    removePartition: (id: any) => any;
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
    loadSirens: () => Promise<SirenWireless[]>;
    updateZone: (hubId: string, zone: Zone, onSuccess?: () => any, silent?: boolean) => void;
    updateSiren: (hubId: string, siren: SirenWireless, onSuccess?: () => any) => void;
    resetDevices: () => void;
    setScannedItems: (scannedItems: string[]) => void;
    resetScannedProducts: () => void;
    setScannedQR: (value: string) => void;
    setShabbatStatus: (value: ShabbatStatusEnum) => void;
    setDeviceUIds: (hubId: string, deviceUIds: string[]) => void;
    getDeviceUIds: (hubId: string) => string[];
    setDeviceUsers: (hubId: string, deviceUsers: DeviceUser[]) => void;
    getDeviceUsers: (hubId: string) => DeviceUser[];
    setIsRoomsViewGrid: (value: boolean) => void;
}

export type DevicesState = State & Actions;

const InitialState: State = {
    scannedQR: null,
    hubs: [],
    zones: [],
    sirens: [],
    partitions: [],
    shabbatStatus: null,
    selectedHubId: null,
    selectedHubName: null,
    error: '',
    scannedItems: [],
    deviceUIds: {},
    deviceUsers: {},
    isRoomsViewGrid: false,
};

const {
    getUserDevices,
    registerDevice,
    checkHubDeviceExist,
    updateHubDevice,
    getUserDevice,
    removeHubDevice,
    deletePartition,
    getPartitions,
    getZones,
    getSirensWireless,
    updateZone,
    updateSireWireless,
    addPartition,
    updatePartition,
    getDeviceName,
    logDevice,
} = useApiService();

export const createDevicesState: StateCreator<DevicesState> = (set, get, api) => ({
    ...InitialState,
    getDeviceUIds: (hubId: string) => {
        return get().deviceUIds[hubId];
    },
    setDeviceUIds: (hubId: string, deviceUIds) => {
        set(state => {
            state.deviceUIds[hubId] = deviceUIds
            return state;
        })
    },
    setDeviceUsers: (hubId: string, users: DeviceUser[]) => {
        set(state => {
            if (!state.deviceUsers[hubId]) {
                state.deviceUsers[hubId] = {};
            }
            state.deviceUsers[hubId] = users;
            return state;
        })
    },
    getDeviceUsers: (hubId: string) => {
        return get().deviceUsers[hubId] as DeviceUser[];
    },
    loadSirens: async () => {
        const {setIsLoading, setError, selectedHubId} = useStore.getState();
        try {
            if (selectedHubId) {
                setIsLoading(true);
                const sirens = selectedHubId ? await getSirensWireless(selectedHubId) : [];
                set(state => {
                    state.sirens = sirens;
                    return state;
                });
            }
            return get().sirens;
        } catch (e) {
            setError(e);
        } finally {
            setIsLoading(false);
        }
    },
    updateSiren: async (hubId: string, siren: SirenWireless, onSuccess?: () => any) => {
        await updateSireWireless(hubId, siren);
        await get().loadSirens();
        onSuccess && onSuccess();
    },
    loadZones: async () => {
        const {setIsLoading, setError, selectedHubId} = useStore.getState();
        try {
            if (selectedHubId) {
                setIsLoading(true);
                const zones = selectedHubId ? await getZones(selectedHubId) : [];
                set(state => {
                    state.zones = zones;
                    return state;
                });
            }
            return get().zones;
        } catch (e) {
            setError(e);
        } finally {
            setIsLoading(false);
        }
    },
    updateZone: async (hubId: string, zone: Zone, onSuccess?: () => any, silent?: boolean) => {
        await updateZone(hubId, zone);
        if (silent) {
            set(state => {
                const index = state.zones.findIndex(z => z.id === zone.id);
                if (index > -1) {
                    state.zones[index] = zone;
                }
                return state;
            })
        } else {
            await get().loadZones();
            onSuccess && onSuccess();
        }
    },
    loadHubs: async (uid: string) => {
        const {setIsLoading, setError, selectedHubId} = useStore.getState();
        try {
            let hubs: HubUnit[] = [];
            let selected = null;
            if (uid) {
                setIsLoading(true);
                hubs = await getUserDevices(uid);
                if (hubs?.length) {
                    for (const hub of hubs) {
                        try {
                            hub.name = hub.name || hub.id;
                        } catch (e) {
                        }
                    }
                    selected = hubs.find(h => h.id === selectedHubId);
                    if (selected == null) {
                        selected = hubs[0];
                    }
                    set(state => {
                        state.selectedHubId = selected?.id || hubs[0].id
                        state.selectedHubName = selected?.name || hubs[0].name;
                        state.hubs = hubs;
                        return state;
                    });
                } else {
                    set(state => {
                        state.selectedHubId = null;
                        state.selectedHubName = '';
                        state.hubs = [];
                        return state;
                    });
                }
            }
            return hubs;
        } catch (error) {
            setError(error)
        } finally {
            setIsLoading(false);
        }
    },
    loadPartitions: async () => {
        const {setIsLoading, setError, selectedHubId} = useStore.getState();
        try {
            if (selectedHubId) {
                setIsLoading(true);
                const partitions = await getPartitions(selectedHubId);
                if (partitions) {
                    set(state => {
                        state.partitions = partitions;
                        return state;
                    });
                }
            }
            return get().partitions;
        } catch (error) {
            setError(error)
        } finally {
            setIsLoading(false);
        }
    },
    selectHub: async (selectedHubId: string) => {
        const state = get();
        const {userProfile, uid, setError} = state;
        try {
            let selectedHubName = get().selectedHubName;
            if (selectedHubId) {
                try {
                    const userName = userProfile?.firstName ? userProfile?.firstName + ' ' + userProfile?.lastName : userProfile?.email;
                    await logDevice(selectedHubId, userName);
                    selectedHubName = await getDeviceName(uid, selectedHubId);
                } catch (e) {
                }
            }
            set(state => {
                state.selectedHubName = selectedHubName;
                state.selectedHubId = selectedHubId;
                return state;
            });
        } catch (error) {
            setError({
                code: error.code,
                params: {device: selectedHubId}
            });
        }
    },
    registerHubDevice: async (newHubId: string, hub: HubUnit, hubName: string, userUID: string, onSuccess: any) => {
        const {setIsLoading, uid, setError, hubs} = useStore.getState();
        try {
            setIsLoading(true);
            if (uid && newHubId && hub) {
                const onResponse = (data: HubUnit, error?: any) => {
                    if (error) {
                        setError(error);
                    }
                };
                get().selectHub(newHubId);
                await registerDevice(uid, newHubId, hub, hubName, userUID, onResponse);
                let updatedHubs = hubs?.length ? [...hubs] : [];
                updatedHubs.push({id: newHubId, ...hub, name: hubName});
                set(state => {
                    state.selectedHubId = newHubId;
                    state.selectedHubName = hubName;
                    state.hubs = updatedHubs;
                    return state;
                });
                onSuccess();
            }
        } catch (error) {
            throw error;
        } finally {
            setIsLoading(false);
        }
    },
    updateHubName: (hubId: string, name: string) => {
        const {hubs} = useStore.getState();
        const index = hubs?.findIndex(h => h.id === hubId);
        const updated = [...hubs];
        if (index > -1) {
            set(state => {
                const updateName = state.selectedHubId === hubId ? name : state.selectedHubName;
                state.selectedHubName = updateName;
                updated[index] = {...updated[index], name: updateName};
                state.hubs = updated;
                return state;
            });
        }
    },
    setShabbatStatus: async (value: ShabbatStatusEnum) => {
        set(state => {
            state.shabbatStatus = value;
            return state;
        });
    },
    checkHubDeviceExist: async (newHubId: string) => {
        const {setIsLoading, uid, setError} = useStore.getState();
        try {
            setIsLoading(true);
            if (uid) {
                return await checkHubDeviceExist(uid, newHubId)
            }
        } catch (error) {
            throw error;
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
                const hub: HubUnit = await getUserDevice(uid, hubId);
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
            setIsLoading(true);
            await deletePartition(selectedHubId, partitionId);
            if (partitions) {
                const updated = [...partitions.filter(obj => +obj.id !== +partitionId)];
                set(state => {
                    state.partitions = updated;
                    return state;
                })
            }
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
    setIsRoomsViewGrid: (value: boolean) => {
        set(state => {
            state.isRoomsViewGrid = value;
            return state;
        })
    }
});



