import React, {useEffect, useState} from "react"
import {NAVIGATIONS, SCREENS} from "../../index";
import {navigate} from "../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RouteProp} from "@react-navigation/native";
import {Alert, Share, TouchableOpacity} from "react-native";
import {ListItem} from "@rneui/base";
import {useTranslation} from "react-i18next";
import {palette} from "../../../theme";
import {ListItemValue} from "../../../components/ListItem/ListItemValue";
import {ListItemTitle} from "../../../components/ListItem/ListItemTitle";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {useStore} from "../../../store";
import {IconSize} from "../../../theme/sizing";
import {UserHub} from "../../../store/hubs.store";
import {createExpirationTime} from "../../../utils/expirationTime";
import {
  $listItem,
} from "../../../shared/styles";
import {useErrorMessage} from "../../../hooks/useErrorMessage";
import {
  ControlMenuTabOptions,
  ControlMenuTabsParamList,
  ControlMenuTabsProps
} from "../../../navigators/Home/ControlMenu/ControlMenuTabs";
import {onNavigationLeave} from "../../../hooks/onNavigationLeave";
import {AccessSettings} from "./AccessSettings/AccessSettings";
import {useApiService} from "../../../services/api.service";
import {Button, TextInput} from "../../../components";

export interface ControlMenuScreenParams {
  hubId: string;
  code: number;
}

export interface ControlMenuScreenRoute extends RouteProp<ControlMenuTabsParamList, any> {
  params?: ControlMenuScreenParams | any
}

export interface ControlMenuScreenProps extends ControlMenuTabsProps<any> {
  navigation: NativeStackNavigationProp<ControlMenuTabsParamList, any, undefined>,
  route: ControlMenuScreenRoute;
}


// /devices/Test_123/desired/configs/zones/001
export const ControlMenuOptions = (props: any) => {
  const {navigation, route} = props;
  const handleBackButtonPress = () => {
    navigation.popToTop();
    // @ts-ignore
    navigation.goBack(null);
    navigate(NAVIGATIONS.HubsStack);
  };
  // const BackButton = () => <BackButton onPress={handleBackButtonPress} title={SCREENS.Hubs}/>
  const params = route.params;
  return {
    ...ControlMenuTabOptions,
    headerShown: true,
    title: params.hubId,
    // headerLeft: () => <BackButton/>
  }
}

export const ControlMenu = ({navigation, route}: ControlMenuScreenProps) => {
  const {t} = useTranslation();

  const {hubId, code} = route.params;

  const {uid, getUserHub, updateUserHub, error, setError} = useStore(state => state);
  const {registerOwner} = useApiService();
  const [userDevice, setUserDevice] = useState<UserHub>();

  const [expanded, setExpanded] = useState(false);
  const [openDatePicker, setOpenDatePicker] = useState(false);
  const [expirationTime, setExpirationTime] = useState<number | null>(null);
  const [displayTime, setDisplayTime] = useState('');

  const errorMessage = useErrorMessage();
  const handleReportsOnPress = () => {
    navigate(NAVIGATIONS.ReportsStack, {hubId})
  }
  const handleNetworkOnPress = () => {
    navigate(SCREENS.NetworkSettings, {hubId})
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
      const updatedUserDevice: UserHub = {...userDevice, expirationTime};
      await updateUserHub(hubId, updatedUserDevice);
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
    if (hubId && !userDevice) {
      getUserHub(hubId).then((device: UserHub) => {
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
    // await registerOwner(hubId, ownerUid)
  }

  return (
    <>

      <AccessSettings hubId={hubId} code={code}/>

      <ListItem containerStyle={$listItem} topDivider={true}>
        <SimpleLineIcon name={'people'} color={palette.green} size={IconSize.ListItem}/>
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

      {/*<ReportsScreen hubId={hubId}/>*/}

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
      {/*    <Dialog.Buttons*/}
      {/*      title="CONFIRM"*/}
      {/*      onPress={() => {*/}
      {/*        console.log(`Option ${checked} was selected!`);*/}
      {/*        toggleDialog5();*/}
      {/*      }}*/}
      {/*    />*/}
      {/*    <Dialog.Buttons title="CANCEL" onPress={toggleDialog5}/>*/}
      {/*  </Dialog.Actions>*/}
      {/*</Dialog>*/}

    </>
  )
}


