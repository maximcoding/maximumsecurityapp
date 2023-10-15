import React, {useEffect, useState} from "react"
import {NAVIGATIONS, PicCodeMode, PinCodeScreenParams, ReportsScreen, SCREENS} from "../../index";
import {navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp} from "@react-navigation/native";
import {Alert, SafeAreaView, Share, Text, TouchableOpacity, View, ViewStyle} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette} from "../../../theme/themes";
import {ListItemValue} from "../../../components/ListItemValue";
import {ListItemTitle} from "../../../components/ListItemTitle";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {useAppStore} from "../../../store";
import {IconSize} from "../../../theme/sizing";
import {UserDevice} from "../../../store/devices.store";
import {minimumDate} from "../../../utils/minimumDate";
import DatePicker from "react-native-date-picker";
import {createExpirationTime} from "../../../utils/expirationTime";
import {spacing} from "../../../theme";
import {
  $listItem,
  $listItemTitleDisabled,
  $listItemValueDisabled, $screen, $screenCenter,
} from "../../../shared/styles";
import {ListItemSubtitle} from "../../../components/ListItemSubTitle";
import {useErrorMessage} from "../../../hooks/useErrorMessage";
import {
  ControlMenuTabOptions,
  ControlMenuTabsParamList,
  ControlMenuTabsProps
} from "../../../navigators/Home/ControlMenu/ControlMenuTabs";
import HeaderBackButton from "../../../components/HeaderBackButton";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {AccessSettings} from "./AccessSettings/AccessSettings";
import {ArmSettings} from "./ArmSettings/ArmSettings";
import {Users} from "./Users/Users";
import {useApiService} from "../../../services/api.service";
import {Button, TextInput} from "../../../components";


//1. When user press learn zone ->
//2. send command to 'zone learn start | stop' /devices/864224060001287/desired/cmd
//3. open listener on // /devices/864224060001287/reported/detectors
//4. open confirm dialog -> to accept detector id to it zone config


// Example of command to arm device
// full arm {pinCode} : UID

// do Arm on whole partition of zones
// part arm {partitionId} {pinCode // roberyCode}

// AFTER DETECTOR ADDED
//AFTER -> zone learn start | stop
// LISTEN DETECTOR RESULT -> /devices/Test_123/reported/detectors/AE57C1


// SEND COMMANDS
// cmd == Command is constructed of 2 parts:
// command : UID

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


// /devices/Test_123/desired/configs/zones/001
export const ControlMenuOptions = (props: any) => {
  const {navigation, route} = props;
  const handleBackButtonPress = () => {
    navigation.popToTop();
    // @ts-ignore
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

export const ControlMenu = ({navigation, route}: ControlMenuScreenProps) => {
  const {t} = useTranslation();

  const {deviceId, code} = route.params;

  const {uid, getUserDevice, getDevices, updateUserDevice, error, setError} = useAppStore(state => state);
  const {registerOwner} = useApiService();
  const [userDevice, setUserDevice] = useState<UserDevice>();

  const [expanded, setExpanded] = useState(false);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [expirationTime, setExpirationTime] = useState<number | null>(null);
  const [displayTime, setDisplayTime] = useState('');

  const errorMessage = useErrorMessage();
  const handleReportsOnPress = () => {
    navigate(NAVIGATIONS.ReportsStack, {deviceId})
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
      const updatedUserDevice: UserDevice = {...userDevice, expirationTime};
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


  const handleOnPressUsers = () => {

  }

  const init = () => {
    setOpenDatePicker(false);
    if (deviceId && !userDevice) {
      getUserDevice(deviceId).then((device: UserDevice) => {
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

  const [ownerUid, setOwnerUid] = useState('');

  const handleAddOwner = async () => {
    await registerOwner(deviceId, ownerUid)
  }

  return (
    <SafeAreaView>

      <AccessSettings deviceId={deviceId} code={code}/>

      <ListItem containerStyle={$listItem} topDivider={true}>
        <SimpleLineIcon name={'people'} color={palette.icon} size={IconSize.ListItem}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle title={'users'}/></ListItem.Title>
          <ListItem.Subtitle><ListItemValue value={t('')}/></ListItem.Subtitle>
        </ListItem.Content>
        <TouchableOpacity onPress={handleOnPressUsers}>
          {/*<ListItem.Title><ListItemValue value={'123'}/></ListItem.Title>*/}
          <ListItem.Chevron/>
        </TouchableOpacity>
      </ListItem>


      {/*// P3lVQtPMQxSjKyVklznOW78Atj62 */}
      <TextInput value={ownerUid} placeholderTextColor={'owner id'} onChange={(value) => setOwnerUid(value)}/>
      <Button onPress={handleAddOwner} title={'add owner'}>
      </Button>

      {/*<ArmSettings/>*/}

      {/*<ReportsScreen deviceId={deviceId}/>*/}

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


