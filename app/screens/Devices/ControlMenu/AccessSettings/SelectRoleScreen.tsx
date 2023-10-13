import {StyleSheet, Text, TextStyle, View} from 'react-native';
import React, {FC, useEffect} from "react";
import {Screen} from "../../../../components/Screen";
import {useAppStore} from "../../../../store";
import {UserRole} from "../../../../types";
import {useTranslation} from "react-i18next";
import {Button} from "../../../../components";
import {palette} from "../../../../theme/themes";
import {$borderRadius, $listItemTitle, $titleStyle} from "../../../../shared/styles";
import {MessagePopup} from "../../../../components/messagePopup";
import {spacing} from "../../../../theme";
import {UserDevice} from "../../../../store/devices.store";
import {RouteProp} from "@react-navigation/native";
import {DevicesNavigatorParamList, DevicesNavigatorProps} from "../../../../navigators";
import {SCREENS} from "../../../index";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";


export interface SelectRoleScreenParams {
  deviceId: string;
  userDevice: UserDevice;
}

interface SelectRoleScreenRoute extends RouteProp<DevicesNavigatorParamList, SCREENS.SelectRole> {
  params: SelectRoleScreenParams | any
}

interface SelectRoleScreenProps extends DevicesNavigatorProps<SCREENS.SelectRole> {
  navigation: NativeStackNavigationProp<DevicesNavigatorParamList, SCREENS.SelectRole>,
  route: SelectRoleScreenRoute;
}

export const SelectRoleScreen: FC<SelectRoleScreenProps> = ({navigation, route}: SelectRoleScreenProps) => {

  const {t} = useTranslation();

  const {deviceId, userDevice} = route.params;
  const role = userDevice.role;
  const {updateUserDevice, error} = useAppStore(state => state);

  const onRolePress = (role: UserRole) => {
    const onCancel = () => {
    };
    const onOk = async () => {
      const updatedUserDevice: UserDevice = {...userDevice, role};
      await updateUserDevice(deviceId, updatedUserDevice);
      navigation.goBack();
    }
    MessagePopup(t, role, onCancel, onOk);
  }


  return (
    <Screen>
      {role && <Text style={styles.selectedRole}>{t(role)}</Text>}
      <View style={styles.modal}>
        <Text style={$titleStyle}>{t(role ? 'switchTo' : 'selectRole')}</Text>
        <Button onPress={() => onRolePress(role === UserRole.Technician ? UserRole.Owner : UserRole.Technician)}
                title={t(role === UserRole.Technician ? UserRole.Owner : UserRole.Technician)}/>
        {!role && <Button onPress={() => onRolePress(UserRole.Owner)} title={t(UserRole.Owner)}/>}
      </View>
    </Screen>
  );
};


const styles = StyleSheet.create({
  modal: {
    borderColor: palette.borderColor,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  selectedRole: {
    ...$titleStyle,
    color: palette.secondary,
    padding: spacing.md,
    textAlign: 'center'
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    backgroundColor: 'white',
    borderRadius: $borderRadius,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: $borderRadius,
    padding: spacing.md,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});
