import React, {FC, useEffect, useState} from "react";
import {Login, PicCodeMode, PinCodeScreenParams, SCREENS, Signup} from "../index";
import {HomeTabsParamList} from "../../navigators/Home/HomeStack";
import {Animated, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle} from "react-native";
import DeviceUnit from "../../components/DeviceUnit";
import {useStore} from "../../store";
import {navigate} from "../../navigators";
import {useNavigation} from "@react-navigation/native";
import {IconSvg, ScreenX} from "../../components";
import {
  $background,
  $borderRadius,
  $glowingShadow, $textCenter,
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
import {IconName} from "../../assets";
import {SceneMap, TabView} from "react-native-tab-view";
import {Screen} from "../../components/Screen";
import {AllDevices} from "./AllDevices";
import {Partitions} from "./Partitions";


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

  const [devices, setDevices] = useState<any>([]);
  const navigation = useNavigation();
  const {downloadUserImage} = useApiService();
  const {setError, updateFcmTokens, getDevices, uid, userProfile} = useStore(state => state);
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

  const handleOnPressDevice = (deviceId: string) => {
    const mode = PicCodeMode.enter;
    const pinCodeParamFs: PinCodeScreenParams = {deviceId, mode};
    navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const handleOnPressAllDevices = () => {

  }

  const handleOnPressPartitions = () => {

  }

  const loadDevices = async () => {
    const devices = await getDevices();
    setDevices(devices ? Object?.keys(devices) : []);
  };
  useEffect(() => {
    loadDevices();
    updateFcmTokens();
    // navigate(NAVIGATIONS.AddDeviceStack);
    // navigation.navigate(SCREENS.SelectedDevice);
  }, []);

  const renderItem = ({item}: any) => (<DeviceUnit onPress={() => handleOnPressDevice(item)} deviceId={item}/>);
  return (
    <ScreenX preset={'scroll'} style={$background}>
      {/*<AvatarHeader/>*/}
      <View style={{
        flexDirection: 'row',
        alignSelf: 'center',
        alignItems: 'center',
        padding: spacing.md,
      }}>
        <View>
          <Text style={{
            ...$textWhite,
            fontSize: fontSize.large,
            fontWeight: '400',
          }}>{t('hubName')}</Text>
        </View>
        <View style={[$glowingShadow, {margin: spacing.md}]}>
          <IconSvg
            name={IconName.Plus}
            size={20}
            color={palette.green}
          />
        </View>
        <View>
          <Text style={{color: palette.white}}></Text>
        </View>
      </View>
      <AllDevicesTabs/>
      {/*<FlatList*/}
      {/*  data={devices}*/}
      {/*  renderItem={renderItem}*/}
      {/*  keyExtractor={(item) => item}*/}
      {/*/>*/}
    </ScreenX>
  );

}


const styles = StyleSheet.create({
  header: {}
});

