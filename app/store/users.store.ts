import {immer} from "zustand/middleware/immer";
import {createJSONStorage, persist} from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {create} from "zustand";
import {createContext} from "react";

interface User {
  id: string
  username: string
  active: boolean
}

type State = {
  users: Record<string, User>
}

type Actions = {
  toggleActive: (userId: string) => void
  deleteAll: () => void;
}

export type UserState = State & Actions;

const InitialState: State = {
  users: {
    '82471c5f-4207-4b1d-abcb-b98547e01a3e': {
      id: '82471c5f-4207-4b1d-abcb-b98547e01a3e',
      username: 'Learn Zustand',
      active: false,
    },
    '354ee16c-bfdd-44d3-afa9-e93679bda367': {
      id: '354ee16c-bfdd-44d3-afa9-e93679bda367',
      username: 'Learn Jotai',
      active: false,
    },
  }
}

const UserState = immer<UserState>((set, get, api) => ({
  ...InitialState,
  toggleActive: (userId: string) =>
    set((state) => {
      state.users[userId].active = !state.users[userId].active
    }),
  deleteAll: () => {
    set({}, false)
  },
}));
const UNIQUE_USERS_KEY = 'user-storage'

export const persisted = persist(UserState, {
  name: UNIQUE_USERS_KEY,
  storage: createJSONStorage(() => AsyncStorage),
  onRehydrateStorage: () => (state) => {
  }
})

export const useUsersStore = create<UserState>()(persisted)

export const UserContext = createContext<UserState | null>(null)
