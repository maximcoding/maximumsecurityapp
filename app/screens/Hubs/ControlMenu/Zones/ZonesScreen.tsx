import React, {FC} from "react"
import {Text, ViewStyle} from "react-native"
import {AppStackScreenProps} from "../../../../navigators";
import {Screen} from "../../../../components/Screen/Screen";

interface ZonesScreenProps extends AppStackScreenProps<any> {
}

export const ZonesScreen: FC<ZonesScreenProps> = function ZonesScreen() {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()

  // Pull in navigation via hook
  // const navigation = useNavigation()
  return (
    <Screen style={$root}>
      <Text>Zones Screen</Text>
    </Screen>
  )
}

const $root: ViewStyle = {
  flex: 1,
}
