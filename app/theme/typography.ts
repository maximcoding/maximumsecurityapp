import {Dimensions, PixelRatio, Platform} from "react-native";

export const customFontsToLoad = {};
const fonts = {};
const {
  width: SCREEN_WIDTH,
  height: SCREEN_HEIGHT,
} = Dimensions.get('window');

// based on iphone 5s's scale
const scale = SCREEN_WIDTH / 320;


function normalize(size: number) {
  const newSize = size * scale
  if (Platform.OS === 'ios') {
    return Math.round(PixelRatio.roundToNearestPixel(newSize))
  } else {
    return Math.round(PixelRatio.roundToNearestPixel(newSize)) - 2
  }
}

const fontSize = {
  tiny: normalize(10),
  mini: normalize(12),
  small: normalize(13),
  medium: normalize(16),
  large: normalize(20),
  xlarge: normalize(24),
};

export const typography = {
  fonts,
  fontSize,
  primary: {
    medium: "Roboto"
  },
  secondary: "",
  code: ""
  // secondary: Platform.select({ ios: fonts.helveticaNeue, android: fonts.sansSerif }),
  // code: Platform.select({ ios: fonts.courier, android: fonts.monospace })
};
