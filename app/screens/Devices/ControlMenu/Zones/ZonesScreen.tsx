import React, {FC} from "react"
import {Text, ViewStyle} from "react-native"
import {ScreenX} from "../../../../components"
import {AppStackScreenProps} from "../../../../navigators";

interface ZonesScreenProps extends AppStackScreenProps<any> {
}

export const ZonesScreen: FC<ZonesScreenProps> = function ZonesScreen() {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()

  // Pull in navigation via hook
  // const navigation = useNavigation()
  return (
    <ScreenX style={$root} preset="scroll">
      <Text>Zones Screen</Text>
    </ScreenX>
  )
}

const $root: ViewStyle = {
  flex: 1,
}
