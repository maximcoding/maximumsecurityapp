import {immer} from "zustand/middleware/immer";
import {createJSONStorage, persist} from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {create} from "zustand";
import {createContext} from "react";
import {DarkTheme, DefaultTheme, Theme} from "@react-navigation/native";
import {palette} from "../theme/themes";
import {produce} from "immer";


const theme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    ...palette,
  },
  dark: false,
};

type State = {
  theme: Theme
  isDarkMode: boolean;
}

type Actions = {
  toggleTheme: () => void;
  setIsDarkMode: (value: boolean) => void;
}

export type ThemeStore = State & Actions;

const ThemeStore = immer<ThemeStore>((set, get, api) => ({
  theme: theme,
  isDarkMode: theme.dark,
  setIsDarkMode: (isDarkMode: boolean) => {
    set({isDarkMode})
    set(produce((state) => state.theme.dark = isDarkMode))
  },
  toggleTheme: (): void => {
    set(({theme: get().theme.dark ? DarkTheme : DefaultTheme}));
  }
}));

const UNIQUE_THEME_KEY = 'theme-storage'

export const persisted = persist(ThemeStore, {
  name: UNIQUE_THEME_KEY,
  storage: createJSONStorage(() => AsyncStorage),
  onRehydrateStorage: () => (state) => {
    console.log('ThemeStore', state);
    state?.setIsDarkMode(!!state?.theme.dark);
  }
})

export const useThemeStore = create<ThemeStore>()(persisted)

export const ThemeContext = createContext<ThemeStore | null>(null)
