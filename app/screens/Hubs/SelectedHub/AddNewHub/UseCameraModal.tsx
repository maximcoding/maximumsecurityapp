import {$background, $buttonToTheBottom, $center, $screenCenter, $screenWithPadding} from "../../../../shared/styles";
import {palette} from "../../../../theme";
import {ImageSvg} from "../../../../assets";
import {View} from "react-native";
import {Button} from "../../../../components";
import React from "react";
import {Screen} from "../../../../components/Screen/Screen";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const UseCameraModal = (props) => {

  const {navigation} = props;

  const handleOnPressOk = () => {
    AsyncStorage.setItem('hideUseCamera', 'true');
    navigation.goBack();
  }
  return (<Screen style={{
    ...$screenWithPadding,
    paddingBottom: 100,
  }}>
    <ImageSvg.HubQR style={{alignSelf: 'center', marginTop: 150}}/>
    <View style={[$buttonToTheBottom]}>
      <Button onPress={handleOnPressOk} title={'ok'}
              style={{
                backgroundColor: palette.transparent,
                borderColor: palette.white
              }}
              textStyle={{
                color: palette.white
              }}
      />
    </View>
  </Screen>)
}
