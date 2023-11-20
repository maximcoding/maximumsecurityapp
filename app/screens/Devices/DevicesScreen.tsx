import React, {FC, useEffect, useRef, useState} from "react";
import {Login, PicCodeMode, PinCodeScreenParams, SCREENS, Signup} from "../index";
import {HomeTabsParamList} from "../../navigators/Home/HomeStack";
import {Animated, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle,} from "react-native";
import DeviceUnit from "../../components/DeviceUnit";
import {useStore} from "../../store";
import {navigate} from "../../navigators";
import {useNavigation} from "@react-navigation/native";
import {IconSvg, ScreenX} from "../../components";
import {
  $background,
  $borderRadius,
  $glowingShadow, $screenCenter, $textCenter,
  $textGray,
  $textSmallGray,
  $textSmallWhite,
  $textWhite
} from "../../shared/styles";
import {useApiService} from "../../services/api.service";
import {AvatarHeader} from "../../components/Avatar/AvatarHeader";
import {fontSize, palette, spacing, typography} from "../../theme";
import {HeaderTitle} from "../../components/HeaderTitle";
import {useTranslation} from "react-i18next";
import {IconName, ImageSvg} from "../../assets";
import {SceneMap, TabView} from "react-native-tab-view";
import {Screen} from "../../components/Screen";
import {AllDevices} from "./AllDevices";
import {Partitions} from "./Partitions";
import AnimatedArrow from "../../components/AnimatedArrow";
import {AnimatedOpacity} from "../../components/AnimatedOpacity";


interface DevicesScreenProps extends HomeTabsParamList {
  navigation: any;
  route?: any;
}

interface HeaderRightProps {
  title: string;
  onPress: any;
}


class AllDevicesTabs extends React.Component<any, any> {

  state: any = {
    index: 0,
    routes: [
      {key: 'first', title: 'allDevices'},
      {key: 'second', title: 'partitions'},
    ],
  };

  _isSelected = (i) => i === this.state.index;

  _handleIndexChange = (index: number) => this.setState({index});

  _renderTabBar = (props: any) => {

    const {t} = useTranslation();

    const handlePressTab = (i) => this.setState({index: i});

    return (
      <View style={$tabBar}>
        {props.navigationState.routes.map((route, i) => {
          return (<TouchableOpacity
              key={i}
              style={this._isSelected(i) ? $activeButtonTab : $buttonTab}
              onPress={() => handlePressTab(i)}>
              <Animated.Text style={this._isSelected(i) ? $activeText : $text}>{t(route.title)}</Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  };

  _renderScene = SceneMap({
    first: AllDevices,
    second: Partitions,
  });


  render() {
    return (
      <Screen style={$background}>
        <TabView
          pagerStyle={$background}
          sceneContainerStyle={$background}
          tabBarPosition={'top'}
          navigationState={this.state}
          renderScene={this._renderScene}
          onIndexChange={this._handleIndexChange}
          renderTabBar={this._renderTabBar}
        />
      </Screen>
    )
  }
}


const $text: TextStyle = {
  ...$textSmallGray,
  color: palette.gray2
}

const $activeText: TextStyle = {
  ...$text,
  color: palette.white
};

const $tabBar: ViewStyle = {
  marginTop: spacing.xs,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
};

const $buttonTab: ViewStyle = {
  // flex: 1,
  alignItems: 'center',
  marginHorizontal: spacing.md,
  paddingVertical: spacing.xxxs,
  // maxWidth: 90
};

const $activeButtonTab: TextStyle = {
  ...$buttonTab,
  borderBottomWidth: 1,
  borderColor: palette.white
};


export const DevicesScreen: FC<DevicesScreenProps> = function DevicesScreen(props: DevicesScreenProps) {

  const {updateFcmTokens} = useStore(state => state);
  const {t} = useTranslation();

  // const handleAddDeviceUnit = () => {
  //   setError('');
  //   const mode = PicCodeMode.set;
  //   const pinCodeParams: PinCodeScreenParams = {
  //     mode,
  //     deviceId: ''
  //   };
  //   navigate(SCREENS.PinCode, pinCodeParams);
  // };


  useEffect(() => {
    updateFcmTokens();
  }, []);

  return (
    <ScreenX preset={'scroll'} style={$background}>
      <View style={styles.container}>
        <Text style={styles.hubName}>{t('hubName')}</Text>
        <AnimatedOpacity style={{margin: spacing.md}}>
          <IconSvg name={IconName.Plus} size={20} color={palette.green}/>
        </AnimatedOpacity>
        <AnimatedArrow/>
      </View>
      <AllDevicesTabs/>
      <View style={$screenCenter}>
        <ImageSvg.HubQR/>
      </View>
    </ScreenX>
  );

}


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  hubName: {...$textWhite, fontSize: fontSize.large, fontWeight: '400'}
});

