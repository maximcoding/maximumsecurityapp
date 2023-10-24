import React from "react";
import {HeaderBackButton} from "../../components/HeaderBackButton";
import {palette} from "../../theme/themes";

const StackScreenOptions: any = ({route}: any) => {
  return {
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
      backgroundColor: palette.background,
      borderBottomWidth: 0,
    },
    headerTitle: () => null,
    headerBackTitleStyle: {
      // display: 'none',
    },
    headerBackImage: () => HeaderBackButton({...props, showTitle: false}),
  }
}

const ModalScreenOptions: any = (props: any) => {

  return {
    ...StackScreenWithBackOptions(props),
    presentation: 'modal',
    headerShown: true,
    unmountOnBlur: true,
  }
};

export {
  StackScreenOptions,
  StackScreenWithBackOptions,
  ModalScreenOptions
}
