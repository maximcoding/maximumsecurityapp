import {FC} from "react";
import {Text, View} from "react-native";
import {$background} from "../../shared/styles";
import {Screen} from "../../components/Screen/Screen";

interface NotificationsProps {
}

export const NotificationsScreen: FC<NotificationsProps> = () => {
  return (<Screen style={$background}>
    <Text>Notifications Screen</Text>
  </Screen>)
}
