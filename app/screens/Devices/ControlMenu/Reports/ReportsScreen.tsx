import React, {FC, useState} from "react"
import {ViewStyle} from "react-native"
import {ScreenX} from "../../../../components";
import {useTranslation} from "react-i18next";


interface ReportsScreenProps {
}

export const ReportsScreen: FC<ReportsScreenProps> = function ReportsScreen() {

  const {t} = useTranslation()
  return (
    <ScreenX style={$root} preset="scroll">
    </ScreenX>
  )
}

const $root: ViewStyle = {
  flex: 1,
}
