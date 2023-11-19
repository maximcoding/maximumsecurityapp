import {TextStyle} from "react-native";
import {palette} from "../../theme/themes";
import {$textStyle} from "../../shared/styles";
import {spacing} from "../../theme";

export const $textInputError: TextStyle = {
  borderColor: palette.orange,
  color: palette.gray0,
}

export const $textInput: TextStyle = $textStyle;
