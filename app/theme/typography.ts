import {normalize} from "@rneui/themed";

export const customFontsToLoad = {};
const fonts = {};

export const fontSize = {
  tiny: normalize(10),
  mini: normalize(12),
  small: normalize(14),
  normal: normalize(16),
  medium: normalize(18),
  large: normalize(20),
  xlarge: normalize(24),
  xxlarge: normalize(38),
};

export const typography = {
  fonts,
  fontSize,
  primary: {
    medium: "Roboto",
  },
  secondary: "",
  code: ""
  // secondary: Platform.select({ ios: fonts.helveticaNeue, android: fonts.sansSerif }),
  // code: Platform.select({ ios: fonts.courier, android: fonts.monospace })
};
