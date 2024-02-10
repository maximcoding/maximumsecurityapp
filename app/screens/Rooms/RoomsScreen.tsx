import {FC} from "react";
import {Text, View} from "react-native";
import {$screenPadding, $textWhite} from "../../shared/styles";
import {ScreenX} from "../../components";

interface RoomsScreenProps {
}

export const RoomsScreen: FC<RoomsScreenProps> = () => {
  return (<ScreenX style={$screenPadding}>
    <Text style={$textWhite}>Rooms Screen</Text>
  </ScreenX>)
}
