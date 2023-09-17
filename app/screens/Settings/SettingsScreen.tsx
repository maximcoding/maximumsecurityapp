import React, {FC} from "react";
import {SafeAreaView, Text, ViewStyle} from "react-native";

interface SettingsScreenProps {
}

// User Settings
// 1. selects his role
// 2. updates personal 4 digit code
// 3. updates personal 4 digit code exp
export const SettingsScreen: FC<SettingsScreenProps> = () => {
  return (
    <SafeAreaView style={$root}>
      <Text>Settings</Text>
    </SafeAreaView>
  );
};

const $root: ViewStyle = {
  flex: 1
};
