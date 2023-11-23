import {View} from "react-native";
import React from "react";
import {useTranslation} from "react-i18next";
import {TextInput} from "../../../../components";

export const Users = () => {

  const {t} = useTranslation();

  const handleOnPress = () => {

  }
  return (<View><TextInput value={''} placeholder={'uid'}/></View>)
}
