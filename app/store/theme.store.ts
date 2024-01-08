import {DarkTheme, DefaultTheme, Theme} from "@react-navigation/native";
import {MyTheme, palette} from "../theme";
import {StateCreator} from "zustand/esm";

type State = {
  theme: Theme,
  isDarkMode: boolean;
}

type Actions = {
  toggleTheme: () => void;
  setIsDarkMode: (value: boolean) => void;
  resetTheme: () => void;
}

let theme: Theme | undefined = {
  colors: {
    ...DefaultTheme.colors,
    ...palette,
    background: palette.black,
  },
  ...MyTheme,
  dark: true,
};

const InitialState: State = {
  theme,
  isDarkMode: theme.dark,
}

export type ThemeState = State & Actions;

export const createThemeState: StateCreator<ThemeState> = (set, get, api) => ({
  ...InitialState,
  setIsDarkMode: (isDarkMode: boolean) => {
    set({isDarkMode})
    set({isDarkMode})
  },
  toggleTheme: (): void => {
    set(({theme: get().theme.dark ? DarkTheme : DefaultTheme}));
  },
  resetTheme: () => set(InitialState),
});


