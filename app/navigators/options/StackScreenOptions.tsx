import {$headerBackTitleStyle, $headerTitleStyle} from "../../shared/styles";
import {palette} from "../../theme/themes";
import React from "react";
import HeaderBackButton from "../../components/HeaderBackButton";

const StackScreenOptions: any = ({route}: any) => {
  return {
    // headerTitle: () => (<Text style={$headerTitleStyle}>{t(route.name)}</Text>),
    headerShown: false,
    headerTitleStyle: {
      ...$headerTitleStyle,
    },
    headerStyle: {
      backgroundColor: palette.background,
    },
  }
};

const StackScreenWithBackOptions: any = (props: any) => {
  return {
    ...StackScreenOptions,
    headerShown: true,
    headerBackTitleStyle: {
      display: 'none',
    },
    headerBackImage: () => HeaderBackButton(props),
  }
}

const ModalScreenOptions: any = ({route}: any) => {
  return {
    ...StackScreenWithBackOptions,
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
