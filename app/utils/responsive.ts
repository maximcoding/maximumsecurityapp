import {Dimensions} from "react-native";

export const responsiveSize = (value: number) => {
  const currentScreen = Dimensions.get('window')
  return (currentScreen.height / currentScreen.width) * value
}
