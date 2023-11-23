import {StyleSheet, Text, TextStyle, View} from 'react-native';
import React, {FC, useEffect} from "react";
import {Screen} from "../../../../components/Screen/Screen";
import {useStore} from "../../../../store";
import {UserRole} from "../../../../types";
import {useTranslation} from "react-i18next";
import {Button} from "../../../../components";
import {palette} from "../../../../theme";
import {$borderRadius, $listItemTitle, $titleStyle} from "../../../../shared/styles";
import {Popup} from "../../../../components/Popup";
import {spacing} from "../../../../theme";
import {UserHub} from "../../../../store/hubs.store";
import {RouteProp} from "@react-navigation/native";
import {HubNavigatorParamList, HubNavigatorProps} from "../../../../navigators";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";


export interface SelectRoleScreenParams {
  hubId: string;
  userDevice: UserHub;
}

interface SelectRoleScreenRoute extends RouteProp<HubNavigatorParamList, any> {
  params: SelectRoleScreenParams | any
}

interface SelectRoleScreenProps extends HubNavigatorProps<any> {
  navigation: NativeStackNavigationProp<HubNavigatorParamList, any>,
  route: SelectRoleScreenRoute;
}

export const SelectRoleScreen: FC<SelectRoleScreenProps> = ({navigation, route}: SelectRoleScreenProps) => {

  const {t} = useTranslation();

  const {hubId, userDevice} = route.params;
  const role = userDevice.role;
  const {updateUserHub, error} = useStore(state => state);

  const onRolePress = (role: UserRole) => {
    const onCancel = () => {
    };
    const onOk = async () => {
      const updatedUserDevice: UserHub = {...userDevice, role};
      await updateUserHub(hubId, updatedUserDevice);
      navigation.goBack();
    }
    Popup(t, role, onCancel, onOk);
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
    borderColor: palette.gray2,
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center',
  },
  selectedRole: {
    ...$titleStyle,
    color: palette.orange,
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
  white: {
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
