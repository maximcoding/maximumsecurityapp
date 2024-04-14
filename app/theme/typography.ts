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
    xxlarge: normalize(30),
    xxxlarge: normalize(38),
};

export const fontFamily = {
    proDisplayRegular: 'SF-Pro-Display-Regular',
    proRoundedRegular: 'SF-Pro-Rounded-Regular',
    proDisplaySemibold: 'SF-Pro-Display-Semibold',
    proRoundedSemibold: 'SF-Pro-Rounded-Semibold',
    proDisplayBold: 'SF-Pro-Display-Bold',
    proRoundedBold: 'SF-Pro-Rounded-Bold',
    proDisplayHeavy: 'SF-Pro-Display-Heavy',
    proRoundedHeavy: 'SF-Pro-Rounded-Heavy',
}

export const typography = {
    fonts,
    fontSize,
    fontFamily,
    primary: {
        medium: "Roboto",
    },
    secondary: "",
    code: ""
};
