import React from "react";
import {palette} from "../../theme";
import {$headerHeight, $screenPadding} from "../../shared/styles";

const StackScreenOptions: any = (props: any) => ({
  ...props,
  headerShown: false,
  headerShadowVisible: false, // removed bottom border
  headerBackTitleVisible: false,
  headerBackTitleStyle: {
    display: 'none',
  },
  headerTitleStyle: {},
  headerStyle: {},
  headerTitle: () => null,
  headerBackImage: () => null,
});

const StackScreenWithHeaderOptions: any = (props: any) => ({
  ...StackScreenOptions(props),
  headerShown: true, // mandatory
  headerStyle: {
    height: $headerHeight,
    backgroundColor: palette.black,
    borderBottomWidth: 0,
  },
})


const ModalScreenOptions: any = (props: any) => {
  return {
    headerShown: false,
    presentation: 'modal',
    gestureEnabled: true,
    cardShadowEnabled: true,
    modalBackgroundOpacity: 1,
    detachPreviousScreen: false, // previous screen to be seen through the active screen
    contentStyle: {backgroundColor: "#2d2d2d"},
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
  StackScreenWithHeaderOptions,
  ModalScreenOptions,
}
