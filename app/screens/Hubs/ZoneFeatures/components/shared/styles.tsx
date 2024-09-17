import {TextStyle, ViewStyle} from "react-native";
import {fontSize, palette, spacing} from "../../../../../theme";
import {$borderRadius} from "../../../../../shared/styles";


export const $zoneFeaturesColumn: ViewStyle = {
  paddingVertical: spacing.sm
}

export const $zoneFeaturesRow: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  ...$zoneFeaturesColumn,
}
export const $zoneFeaturesRowInside: ViewStyle = {
  ...$zoneFeaturesRow,
  paddingBottom: 0
}

export const $inputWidth: ViewStyle = {
  width: 40
}

export const $inputHeight: ViewStyle = {
  height: 32
}

export const $zoneFeaturesInput: TextStyle = {
  borderRadius: $borderRadius,
  textAlign: 'center',
  paddingTop: 0,
  paddingBottom: 0,
  paddingLeft: 5,
  backgroundColor: palette.gray4,
  ...$inputHeight,
  ...$inputWidth,
  fontSize: fontSize.normal,
  color: palette.gray0
};
