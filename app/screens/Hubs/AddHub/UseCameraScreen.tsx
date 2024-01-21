import {$buttonTextWhite, $buttonToTheBottom, $screenWithPadding} from "../../../shared/styles";
import {palette} from "../../../theme";
import {ImageSvg} from "../../../assets";
import {View} from "react-native";
import {Button} from "../../../components";
import React from "react";
import {Screen} from "../../../components/Screen/Screen";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {navigate} from "../../../navigators";
import {NAVIGATIONS, SCREENS} from "../../index";

export const UseCameraScreen = (props) => {

  const handleOk = () => {
    AsyncStorage.setItem('hideUseCamera', 'true');
    navigate(NAVIGATIONS.AddDeviceStack);
  }

  return (<Screen style={{paddingBottom: 100, ...$screenWithPadding}}>
    <ImageSvg.HubQR style={{alignSelf: 'center', marginTop: 150}}/>
    <View style={[$buttonToTheBottom]}>
      <Button onPress={handleOk} title={'ok'}
              style={{
                backgroundColor: palette.transparent,
                borderColor: palette.white
              }}
              textStyle={$buttonTextWhite}
      />
    </View>
  </Screen>)
}
