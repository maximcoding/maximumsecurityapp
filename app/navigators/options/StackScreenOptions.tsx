import {$screenBackButtonStyle, $screenTitle} from "../../shared/styles";
import {palette} from "../../theme/themes";
import React from "react";
import ScreenBackButton from "../../components/ScreenBackButton";

const StackScreenOptions: any = ({route}: any) => {
  return {
    headerShown: false,
    headerTitleStyle: {
      ...$screenTitle,
    },
    headerStyle: {
      backgroundColor: palette.background,
    },
  }
};

const StackScreenWithBackOptions: any = (props: any) => {
  return {
    ...StackScreenOptions(props),
    headerShown: true,
    headerBackTitleStyle: {
      display: 'none',
      //   ...$headerBackTitleStyle,
    },
    headerBackImage: () => ScreenBackButton(props),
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
