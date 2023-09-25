import {Screen} from "../../../components/Screen";
import {useAppStore} from "../../../store";
import {Text} from "react-native";

export const DeviceSettingsScreen = () => {
  const uid = useAppStore(state => state.uid);
  return <Screen><Text>Device Settings Screen</Text></Screen>
}


// Questions about PIN Code

// If it used for specific Device -> So the PIN Code Should be changed under it device details ?

// Cannot access with same PIN code to multiple devices ?

