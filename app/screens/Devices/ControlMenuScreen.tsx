import React, {useEffect, useState} from "react"
import {NAVIGATIONS, PicCodeMode, PinCodeScreenParams, SCREENS} from "../index";
import {navigate} from "../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp} from "@react-navigation/native";
import {Alert, SafeAreaView, Share, Text, TouchableOpacity, View, ViewStyle} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette} from "../../theme/themes";
import {ListItemValue} from "../../components/ListItemValue";
import {ListItemTitle} from "../../components/ListItemTitle";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {useAppStore} from "../../store";
import {IconSize} from "../../theme/sizing";
import {IUserDevice} from "../../store/devices.store";
import {minimumDate} from "../../utils/minimumDate";
import DatePicker from "react-native-date-picker";
import {createExpirationTime} from "../../utils/expirationTime";
import {spacing} from "../../theme";
import {
  $listItem,
  $listItemTitleDisabled,
  $listItemValueDisabled,
} from "../../shared/styles";
import {ListItemSubtitle} from "../../components/ListItemSubTitle";
import {useErrorMessage} from "../../hooks/useErrorMessage";
import {
  ControlMenuTabOptions,
  ControlMenuTabsParamList,
  ControlMenuTabsProps
} from "../../navigators/Home/ControlMenu/ControlMenuTabs";
import HeaderBackButton from "../../components/HeaderBackButton";
import {onNavigationLeave} from "../../hooks/onNavigationLeave";


export interface ControlMenuScreenParams {
  deviceId: string;
  code: number;
}

export interface ControlMenuScreenRoute extends RouteProp<ControlMenuTabsParamList, SCREENS.ControlMenu> {
  params?: ControlMenuScreenParams | any
}

export interface ControlMenuScreenProps extends ControlMenuTabsProps<SCREENS.ControlMenu> {
  navigation: NativeStackNavigationProp<ControlMenuTabsParamList, SCREENS.ControlMenu, undefined>,
  route: ControlMenuScreenRoute;
}


export const ControlMenuOptions = ({navigation, route}: any) => {
  const handleBackButtonPress = () => {
    navigation.popToTop();
    navigation.goBack(null);
    navigate(NAVIGATIONS.DevicesStack);
  };
  const BackButton = () => <HeaderBackButton onPress={handleBackButtonPress} title={SCREENS.Devices}/>
  const params = route.params;
  return {
    ...ControlMenuTabOptions,
    headerShown: true,
    title: params.deviceId,
    headerLeft: () => <BackButton/>
  }
}

export const ControlMenuScreen = ({navigation, route}: ControlMenuScreenProps) => {
  const {t} = useTranslation();
  const {deviceId, code} = route.params;
  const {uid, getUserDevice, getDevices, updateUserDevice, error, setError} = useAppStore(state => state);
  const [userDevice, setUserDevice] = useState<IUserDevice>();
  const [expanded, setExpanded] = useState(false);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [expirationTime, setExpirationTime] = useState<number | null>(null);
  const [displayTime, setDisplayTime] = useState('');

  const handleExpirationTimePress = () => setOpenDatePicker(true);
  const errorMessage = useErrorMessage();

  const handlePinCodePress = () => {
    const mode = PicCodeMode.update;
    const pinCodeParams: PinCodeScreenParams = {deviceId, mode, code: parseInt(code)};
    navigate(SCREENS.PinCode, pinCodeParams);
  }

  const handleReportsOnPress = () => {
    navigate(NAVIGATIONS.ReportsStack, {deviceId})
  }

  const handleRoleOnPress = () => {
    navigate(NAVIGATIONS.ReportsStack, {deviceId, userDevice});
  }

  const handleNetworkOnPress = () => {
    navigate(SCREENS.NetworkSettings, {deviceId})
  }

  const handleShareButton = async () => {
    try {
      const result = await Share.share({
        title: t('shareUIDMessage'),
        message: t(uid)
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      Alert.alert(error.message);
    }
  }

  const handleConfirmDate = async (date: Date) => {
    const expirationTime = createExpirationTime(date);
    setOpenDatePicker(false);
    setExpirationTime(expirationTime);
    if (userDevice) {
      const updatedUserDevice: IUserDevice = {...userDevice, expirationTime};
      await updateUserDevice(deviceId, updatedUserDevice);
      // TODO toast
    }
  };

  const handleCancelDate = () => {
    if (userDevice) {
      setExpirationTime(null);
      setOpenDatePicker(false)
    }
  };

  const init = () => {
    setOpenDatePicker(false);
    if (deviceId && !userDevice) {
      getUserDevice(deviceId).then((device: IUserDevice) => {
        setUserDevice(device);
        setExpirationTime(device?.expirationTime);
        setDisplayTime(new Date(device?.expirationTime).toLocaleString());
      })
    }
  }

  useEffect(() => {
    init();
  }, []);

  onNavigationLeave(() => {
    init();
  });

  return (
    <SafeAreaView>
      <ListItem.Accordion
        icon={<SimpleLineIcon name={'arrow-down'} color={palette.icon} size={12}/>}
        bottomDivider containerStyle={$listItem}
        content={
          <>
            <SimpleLineIcon style={$accordionListItemIcon} name={'shield'} color={palette.icon}
                            size={IconSize.ListItem}/>
            <ListItem.Content>
              <ListItem.Title><ListItemTitle title={'accessSettings'}/></ListItem.Title>
              <ListItem.Subtitle><ListItemSubtitle title={t('pinCode')}/></ListItem.Subtitle>
            </ListItem.Content>
          </>
        }
        isExpanded={expanded}
        onPress={() => setExpanded(!expanded)}
      >
        <ListItem containerStyle={$listItem} topDivider={true}>
          <SimpleLineIcon name={'clock'} color={palette.icon} size={IconSize.ListItem}/>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle title={'expirationTime'}/></ListItem.Title>
          </ListItem.Content>
          <TouchableOpacity onPress={handleExpirationTimePress}>
            <ListItem.Title><ListItemValue value={displayTime}/></ListItem.Title>
          </TouchableOpacity>
        </ListItem>
        <ListItem containerStyle={$listItem} topDivider={true}>
          <SimpleLineIcon name={'shield'} color={palette.disabled} size={IconSize.ListItem}/>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle style={$listItemTitleDisabled} title={'pinCode'}/></ListItem.Title>
          </ListItem.Content>
          <TouchableOpacity disabled={true} onPress={handlePinCodePress}>
            <ListItem.Title><ListItemValue style={$listItemValueDisabled} value={userDevice?.code}/></ListItem.Title>
          </TouchableOpacity>
          <SimpleLineIcon name={'lock'} color={palette.disabled} size={IconSize.ListItem}/>
        </ListItem>
        <ListItem containerStyle={$listItem} topDivider={true}>
          <SimpleLineIcon name={'user'} color={palette.disabled} size={IconSize.ListItem}/>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle style={$listItemTitleDisabled} title={'role'}/></ListItem.Title>
          </ListItem.Content>
          <TouchableOpacity disabled={true} onPress={handleRoleOnPress}>
            <ListItem.Subtitle><ListItemValue style={$listItemValueDisabled}
                                              value={t(userDevice?.role)}/></ListItem.Subtitle>
          </TouchableOpacity>
          <SimpleLineIcon name={'lock'} color={palette.disabled} size={IconSize.ListItem}/>
          {/*<ListItem.Chevron/>*/}
        </ListItem>
      </ListItem.Accordion>


      <DatePicker
        modal
        title={t('expirationTime')}
        mode={'datetime'}
        minimumDate={minimumDate()}
        open={openDatePicker}
        is24hourSource={'device'}
        date={userDevice ? new Date(userDevice?.expirationTime) : new Date()}
        onConfirm={(value) => handleConfirmDate(value)}
        onCancel={handleCancelDate}
      />

      {/*<ListItem bottomDivider containerStyle={$listItem}>*/}
      {/*  <SimpleLineIcon name={'calendar'} color={palette.icon} size={16}/>*/}
      {/*  <ListItem.Content onPress={handlePinPress}>*/}
      {/*    <ListItem.Title><ListItemTitle title={'calendar'}/></ListItem.Title>*/}
      {/*    /!*<ListItem.Subtitle><ListItemValue value={t('accessSettings')}/></ListItem.Subtitle>*!/*/}
      {/*  </ListItem.Content>*/}
      {/*  <ListItem.Chevron/>*/}
      {/*</ListItem>*/}

      {/*<ListItem bottomDivider containerStyle={$listItem}>*/}
      {/*  <SimpleLineIcon name={'user'} color={palette.icon} size={16}/>*/}
      {/*  <ListItem.Content onPress={handlePinPress}>*/}
      {/*    <ListItem.Title><ListItemTitle title={'users'}/></ListItem.Title>*/}
      {/*    /!*<ListItem.Subtitle><ListItemValue value={t('accessSettings')}/></ListItem.Subtitle>*!/*/}
      {/*  </ListItem.Content>*/}
      {/*  <ListItem.Chevron/>*/}
      {/*</ListItem>*/}

      {/*<ListItem bottomDivider containerStyle={$listItem}>*/}
      {/*  <SimpleLineIcon name={'phone'} color={palette.icon} size={16}/>*/}
      {/*  <ListItem.Content onPress={handlePinPress}>*/}
      {/*    <ListItem.Title><ListItemTitle title={'contacts'}/></ListItem.Title>*/}
      {/*    /!*<ListItem.Subtitle><ListItemValue value={t('accessSettings')}/></ListItem.Subtitle>*!/*/}
      {/*  </ListItem.Content>*/}
      {/*  <ListItem.Chevron/>*/}
      {/*</ListItem>*/}

      {/*<ListItem bottomDivider containerStyle={$listItem} onPress={handleReportsOnPress}>*/}
      {/*  <SimpleLineIcon name={'screen-tablet'} color={palette.icon} size={16}/>*/}
      {/*  <ListItem.Content>*/}
      {/*    <ListItem.Title><ListItemTitle title={'reports'}/></ListItem.Title>*/}
      {/*    <ListItem.Subtitle><ListItemValue value={t('accessSettings')}/></ListItem.Subtitle>*/}
      {/*  </ListItem.Content>*/}
      {/*  <ListItem.Chevron/>*/}
      {/*</ListItem>*/}

      {/*<ListItem bottomDivider containerStyle={$listItem} onPress={handleNetworkOnPress}>*/}
      {/*  <SimpleLineIcon name={'lock-open'} color={palette.icon} size={16}/>*/}
      {/*  <ListItem.Content>*/}
      {/*    <ListItem.Title><ListItemTitle title={'networks'}/></ListItem.Title>*/}
      {/*    <ListItem.Subtitle><ListItemValue value={t('configuration')}/></ListItem.Subtitle>*/}
      {/*  </ListItem.Content>*/}
      {/*  <ListItem.Chevron/>*/}
      {/*</ListItem>*/}

      {/*<Dialog*/}
      {/*  isVisible={}*/}
      {/*  onBackdropPress={toggleDialog5}*/}
      {/*>*/}
      {/*  <Dialog.Title title="Select Preference"/>*/}
      {/*  {['Option 1', 'Option 2'].map((l, i) => (*/}
      {/*    <CheckBox*/}
      {/*      key={i}*/}
      {/*      title={l}*/}
      {/*      containerStyle={{backgroundColor: 'white', borderWidth: 0}}*/}
      {/*      checkedIcon="dot-circle-o"*/}
      {/*      uncheckedIcon="circle-o"*/}
      {/*      checked={checked === i + 1}*/}
      {/*      onPress={() => setChecked(i + 1)}*/}
      {/*    />*/}
      {/*  ))}*/}

      {/*  <Dialog.Actions>*/}
      {/*    <Dialog.Button*/}
      {/*      title="CONFIRM"*/}
      {/*      onPress={() => {*/}
      {/*        console.log(`Option ${checked} was selected!`);*/}
      {/*        toggleDialog5();*/}
      {/*      }}*/}
      {/*    />*/}
      {/*    <Dialog.Button title="CANCEL" onPress={toggleDialog5}/>*/}
      {/*  </Dialog.Actions>*/}
      {/*</Dialog>*/}

    </SafeAreaView>
  )
}

const $errorMessage: ViewStyle = {
  position: "absolute",
  backgroundColor: palette.white,
  borderWidth: 1,
  borderRadius: 5,
  top: 100,
  left: 20
}

const $listValueIcon: ViewStyle = {
  paddingLeft: spacing.sm,
}

const $listValueButton: ViewStyle = {
  flexDirection: "row",
}

const $accordionListItemIcon: ViewStyle = {
  paddingRight: spacing.md
}


const $pinLock: ViewStyle = {
  flexDirection: 'row'
}
