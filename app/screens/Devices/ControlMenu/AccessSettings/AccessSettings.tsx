import {ListItem} from "@rneui/base";
import SimpleLineIcon from "react-native-vector-icons/SimpleLineIcons";
import {palette} from "../../../../theme/themes";
import {
  $accordionListItemIcon,
  $listItem, $listItemTitle,
  $listItemTitleDisabled,
  $listItemValueDisabled
} from "../../../../shared/styles";
import {IconSize} from "../../../../theme/sizing";
import {ListItemTitle} from "../../../../components/ListItemTitle";
import {ListItemSubtitle} from "../../../../components/ListItemSubTitle";
import {Alert, Share, TouchableOpacity, View} from "react-native";
import {ListItemValue} from "../../../../components/ListItemValue";
import DatePicker from "react-native-date-picker";
import {minimumDate} from "../../../../utils/minimumDate";
import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {useAppStore} from "../../../../store";
import {IUserDevice} from "../../../../store/devices.store";
import {useErrorMessage} from "../../../../hooks/useErrorMessage";
import {PicCodeMode, PinCodeScreenParams} from "./PinCodeScreen";
import {navigate} from "../../../../navigators";
import {NAVIGATIONS, SCREENS} from "../../../index";
import {createExpirationTime} from "../../../../utils/expirationTime";
import {onNavigationLeave} from "../../../../hooks/onNavigationLeave";

export interface AccessSettingsProps {
  deviceId: string;
  code: string;
}

export const AccessSettings = ({deviceId, code}: AccessSettingsProps) => {

  const {t} = useTranslation();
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


  const handleRoleOnPress = () => {
    navigate(NAVIGATIONS.ReportsStack, {deviceId, userDevice});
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


  return (<>
    <ListItem.Accordion
      icon={<SimpleLineIcon name={'arrow-down'} color={palette.icon} size={12}/>}
      bottomDivider containerStyle={$listItem}
      content={
        <>
          <SimpleLineIcon style={$accordionListItemIcon} name={'shield'} color={palette.icon} size={IconSize.ListItem}/>
          <ListItem.Content>
            <ListItem.Title><ListItemTitle title={'accessSettings'}/></ListItem.Title>
            <ListItem.Subtitle><ListItemSubtitle title={t('pinCode')}/></ListItem.Subtitle>
          </ListItem.Content>
        </>
      }
      isExpanded={expanded}
      onPress={() => setExpanded(!expanded)}>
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
        <SimpleLineIcon name={'shield'} color={palette.icon} size={IconSize.ListItem}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle style={$listItemTitle} title={'pinCode'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity disabled={false} onPress={handlePinCodePress}>
          <ListItem.Title><ListItemValue style={$listItemTitle} value={userDevice?.code}/></ListItem.Title>
        </TouchableOpacity>
        <SimpleLineIcon name={'lock'} color={palette.icon} size={IconSize.ListItem}/>
      </ListItem>
      <ListItem containerStyle={$listItem} topDivider={true}>
        <SimpleLineIcon name={'user'} color={palette.icon} size={IconSize.ListItem}/>
        <ListItem.Content>
          <ListItem.Title><ListItemTitle style={$listItemTitle} title={'role'}/></ListItem.Title>
        </ListItem.Content>
        <TouchableOpacity disabled={false} onPress={handleRoleOnPress}>
          <ListItem.Subtitle><ListItemValue style={$listItemTitle}
                                            value={t(userDevice?.role)}/></ListItem.Subtitle>
        </TouchableOpacity>
        <SimpleLineIcon name={'lock'} color={palette.icon} size={IconSize.ListItem}/>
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
    /></>)
}
