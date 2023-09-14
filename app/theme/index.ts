import {configureFonts, MD2LightTheme, PaperProvider} from 'react-native-paper';
import {fontConfig} from "./fonts";

export * from "./colors"
export * from "./spacing"
export * from "./typography"
export * from "./timing"


export const theme = {
  ...MD2LightTheme,
  fonts: configureFonts({config: fontConfig, isV3: false}),
  colors: {
    ...MD2LightTheme.colors,
    primary: 'tomato',
    secondary: 'yellow',
  },
};
