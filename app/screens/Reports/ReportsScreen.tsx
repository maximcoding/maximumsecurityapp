import React, {FC, useState} from "react"
import {Text, ViewStyle} from "react-native"
import {ScreenX} from "../../components";
import {useNavigation} from "@react-navigation/native";
import {useStore} from "../../store/useStore";


interface ReportsScreenProps {
}

export const ReportsScreen: FC<ReportsScreenProps> = function ReportsScreen() {

  const navigation = useNavigation()
  const store = useStore(store => store);
  return (
    <ScreenX style={$root} preset="scroll">
      <Text>Reports Screen</Text>
    </ScreenX>
  )
}

const $root: ViewStyle = {
  flex: 1,
}
