import React from "react";
import {HeaderBackButton} from "../../components/Header/HeaderBackButton";
import {palette} from "../../theme/themes";
import {$headerHeight, $shadowBlack, $shadowWhite} from "../../shared/styles";
import {Dimensions, Text, View} from "react-native";
import LinearGradient from 'react-native-linear-gradient';
import {ImageSvg} from "../../assets";

const StackScreenOptions: any = (props: any) => {
  return {
    ...props,
    headerShown: false,
    headerTitleStyle: {},
    headerStyle: {
      backgroundColor: 'yellow',
    },
  }
};

const StackScreenWithBackOptions: any = (props: any) => {
  return {
    ...StackScreenOptions(props),
    headerShown: true,
    headerShadowVisible: false, // removed bottom border
    // headerBackTitleVisible: false,
    headerStyle: {
      height: $headerHeight,
      backgroundColor: palette.background,
      borderBottomWidth: 0,
    },
    headerTitle: () => null,
    headerBackTitleStyle: {
      display: 'none',
    },
    headerBackImage: () => (<HeaderBackButton showTitle={false} {...props}/>),
  }
}

const ModalScreenOptions: any = (props: any) => {
  const {width, height} = Dimensions.get('screen');

  return {
    headerShown: false,
    presentation: 'modal',
    gestureEnabled: true,
    cardShadowEnabled: true,
    modalBackgroundOpacity: 1,
    detachPreviousScreen: false, // previous screen to be seen through the active screen
    contentStyle: { backgroundColor: "#2d2d2d" },
    // cardOverlayEnabled: true,
    // cardOverlay: () => (),
    // presentation: "transparentModal",
    unmountOnBlur: false,
    headerTitleStyle: {
      display: 'none',
    },
    cardStyle: {
      marginTop: 100,
      backgroundColor: 'transparent'
    },
  }
};

export {
  StackScreenOptions,
  StackScreenWithBackOptions,
  ModalScreenOptions
}
