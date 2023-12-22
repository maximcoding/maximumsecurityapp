import {fontSize, palette, spacing} from "../../../../theme";
import {$textSmallGray, $textWhite} from "../../../../shared/styles";
import {AllDevices} from "./AllDevices/AllDevices";
import {Partitions} from "./Partitions";
import React, {useState} from "react";
import {Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import {SCREENS} from "../../../index";
import {TabButtons} from "../../../../components/Buttons/TabButtons";
import {useTranslation} from "react-i18next";

export const HubTabs = (props: any) => {

  const [selectedIndex, setSelectedIndex] = useState(0);
  const {t} = useTranslation();
  const screens = [
    {
      key: 'first',
      title: t(SCREENS.AllDevices),
      component: <AllDevices/>,
    },
    {
      key: 'second',
      title: t(SCREENS.Partitions),
      component: <Partitions {...props}/>,
    },
  ];

  const onIndexChange = i => setSelectedIndex(i);

  const renderTabView = () => screens[selectedIndex].component;

  return (<View style={{flex: 1}}>
    <TabButtons routes={screens}
                selectedIndex={selectedIndex}
                onPress={onIndexChange}
                tabBarStyle={$tabBarStyle}
                buttonStyle={$buttonStyle}
                buttonStyleText={$text}
                activeButtonStyle={$activeButtonStyle}
                activeButtonTextStyle={$activeText}/>
    {renderTabView()}
  </View>)
}


const $text: TextStyle = {
  ...$textSmallGray,
  fontSize: fontSize.normal,
  letterSpacing: 0.37,
  color: palette.gray2
};
const $activeText: TextStyle = {
  ...$text,
  color: palette.white
};
const $tabBarStyle: ViewStyle = {
  alignItems: 'center',
  justifyContent: 'center',
};
const $buttonStyle: ViewStyle = {
  marginHorizontal: spacing.lg,
  paddingVertical: spacing.xxxs,
};
const $activeButtonStyle: TextStyle = {
  ...$buttonStyle,
  borderBottomWidth: 1,
  borderColor: palette.white
};
