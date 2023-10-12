import {TextStyle} from "react-native";
import {palette} from "../../theme/themes";
import {$textStyle} from "../../shared/styles";

export const $textInputError: TextStyle = {
  borderColor: palette.danger,
  color: palette.text,
}

export const $textInput: TextStyle = {
  ...$textStyle,
  color: palette.textInput,
}
