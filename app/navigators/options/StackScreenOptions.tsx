import React from "react";
import {HeaderBackButton} from "../../components/Header/HeaderBackButton";
import {palette} from "../../theme/themes";
import {normalize} from "@rneui/themed";
import {$headerHeight} from "../../shared/styles";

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
      // display: 'none',
    },
    headerBackImage: () => (<HeaderBackButton showTitle={false} {...props}/>),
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
