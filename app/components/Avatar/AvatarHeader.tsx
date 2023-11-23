import {StyleSheet, Text, View} from "react-native";
import {$screenPadding} from "../../shared/styles";
import React from "react";
import {SandwichButton} from "../Buttons/SandwichButton";
import {AvatarName} from "./AvatarName";

export const AvatarHeader = () => {

  return (<View style={styles.container}>
    <AvatarName/>
    <SandwichButton/>
  </View>)
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    ...$screenPadding,
  }
})
