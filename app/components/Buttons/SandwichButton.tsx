import {TouchableOpacity} from "react-native";
import {IconSvg} from "../IconSvg";
import {IconName} from "../../assets";
import React from "react";

export const SandwichButton = () => <TouchableOpacity style={{justifyContent: 'center'}}>
  <IconSvg name={IconName.Sandwich}/>
</TouchableOpacity>
