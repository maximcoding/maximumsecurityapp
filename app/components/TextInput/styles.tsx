import {TextStyle} from "react-native";
import {palette} from "../../theme";
import {$textSmallGray, $textSmallWhite} from "../../shared/styles";

export const $textInputError: TextStyle = {
  borderColor: palette.orange,
  color: palette.gray0,
}

export const $textInput: TextStyle = $textSmallWhite;
