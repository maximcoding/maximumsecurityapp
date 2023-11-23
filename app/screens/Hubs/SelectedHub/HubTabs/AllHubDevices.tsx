import {FlatList, Text, View, ViewStyle} from "react-native";
import {$center, $screen, $screenWithPadding, $scrollScreen} from "../../../../shared/styles";
import HubUnit from "../../../../components/HubUnit";
import React, {useEffect, useState} from "react";
import {PicCodeMode, PinCodeScreenParams} from "../../ControlMenu/AccessSettings/PinCodeScreen";
import {navigate} from "../../../../navigators";
import {SCREENS} from "../../../index";
import {useStore} from "../../../../store";
import {ImageSvg} from "../../../../assets";
import {Button, ScreenX} from "../../../../components";
import {AnimatedGlowingShadow} from "../../../../components/Animated/AnimatedGlowingShadow";
import {useTranslation} from "react-i18next";
import {Screen} from "../../../../components/Screen/Screen";
import AnimatedArrow from "../../../../components/Animated/AnimatedArrow";
import {palette, spacing} from "../../../../theme";

export const AllHubDevices = () => {

  const {hubs, selectedHubId, getHubDevices} = useStore();
  const {t} = useTranslation();

  const [showScanHubQR, setShowScanHubQR] = useState(false);

  const [showAddDevices, setShowAddDevices] = useState(false);
  const handleOnPressDevice = (hubId: string) => {
    const mode = PicCodeMode.enter;
    const pinCodeParamFs: PinCodeScreenParams = {hubId, mode};
    navigate(SCREENS.PinCode, pinCodeParamFs);
  }

  const renderItem = ({item}: any) => {
    return <HubUnit onPress={() => handleOnPressDevice(item)} hubId={item}/>;
  }

  const handleAddDevices = () => {

  }

  useEffect(() => {
    if (hubs && selectedHubId) {
      getHubDevices(selectedHubId);
    }
  }, [selectedHubId]);

  useEffect(() => {
    setShowScanHubQR(!hubs);
  }, [hubs])

  useEffect(() => {
    setShowAddDevices(!!selectedHubId);
  }, [selectedHubId])

  if (showScanHubQR) {
    return (<View style={$center}>
      <ImageSvg.HubQR/>
    </View>)
  }

  if (showAddDevices) {
    return (<Screen style={[$screenWithPadding]}>
      <View style={[$center, {flex: 2}]}>
        <ImageSvg.AddDevice/>
      </View>
      <View style={[$center, {flex: 1}]}>
        <AnimatedArrow style={[$animatedArrow]}/>
      </View>
      <View style={[$center, {flex: 1}]}>
        <AnimatedGlowingShadow style={{width: '100%', justifyContent: 'flex-end'}}>
          <Button
            style={{backgroundColor: palette.green}}
            onPress={handleAddDevices} title={t('addDevices')}/>
        </AnimatedGlowingShadow>
      </View>
    </Screen>)
  }

  return (<ScreenX preset={'scroll'} contentContainerStyle={{flex: 1}} safeAreaEdges={["top", "bottom"]}>
    <FlatList
      data={[]}
      renderItem={renderItem}
      keyExtractor={(item) => item}
    />
  </ScreenX>)
}

const $animatedArrow: ViewStyle = {
  position: 'relative',
  display: 'flex',
  left: 0,
  transform: [{rotate: '-90deg'}],
};
