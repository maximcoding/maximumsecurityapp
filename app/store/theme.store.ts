import {DarkTheme, DefaultTheme, Theme} from "@react-navigation/native";
import {MyTheme, palette} from "../theme/themes";
import {StateCreator} from "zustand/esm";



let theme: Theme | undefined = {
  colors: {
    ...DefaultTheme.colors,
    ...palette,
  },
  ...MyTheme,
  dark: true,
};


type State = {
  theme: Theme,
  isDarkMode: boolean;
}

const initialState: State = {
  theme: theme,
  isDarkMode: theme.dark
}

type Actions = {
  toggleTheme: () => void;
  setIsDarkMode: (value: boolean) => void;
}

export type ThemeState = State & Actions;

export const createThemeState: StateCreator<ThemeState> = (set, get, api) => ({
  ...initialState,
  setIsDarkMode: (isDarkMode: boolean) => {
    set({isDarkMode})
    set({isDarkMode})
  },
  toggleTheme: (): void => {
    set(({theme: get().theme.dark ? DarkTheme : DefaultTheme}));
  }
});


