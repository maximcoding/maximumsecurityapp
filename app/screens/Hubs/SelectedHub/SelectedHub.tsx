import React, {FC, useEffect, useState} from "react";
import {HomeTabsParamList} from "../../../navigators/Home/HomeStack";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useStore} from "../../../store";
import {IconSvg, ScreenX} from "../../../components";
import {
  $background,
  $textWhite
} from "../../../shared/styles";
import {fontSize, palette, spacing, typography} from "../../../theme";
import {useTranslation} from "react-i18next";
import {IconName} from "../../../assets";
import {AnimatedGlowingShadow} from "../../../components/Animated/AnimatedGlowingShadow";
import AnimatedArrow from "../../../components/Animated/AnimatedArrow";
import {navigate} from "../../../navigators";
import {NAVIGATIONS} from "../../index";
import {HubTabs} from "./HubTabs/HubTabs";


interface HubScreenProps extends HomeTabsParamList {
  navigation: any;
  route?: any;
}

interface HeaderRightProps {
  title: string;
  onPress: any;
}

export const SelectedHub: FC<HubScreenProps> = function DevicesScreen(props: HubScreenProps) {

  const {updateFcmTokens, hubs, selectedHubId} = useStore(state => state);
  const [userHasAnyHubInstaller, setUserHasAnyHubInstalled] = useState(false);
  const {t} = useTranslation();

  // const handleAddDeviceUnit = () => {
  //   setError('');
  //   const mode = PicCodeMode.set;
  //   const pinCodeParams: PinCodeScreenParams = {
  //     mode,
  //     hubId: ''
  //   };
  //   navigate(SCREENS.PinCode, pinCodeParams);
  // };

  useEffect(() => {
    setUserHasAnyHubInstalled(!!hubs);
  }, [hubs])

  useEffect(() => {
    updateFcmTokens();
  }, []);

  return (
    <ScreenX preset={'scroll'} style={$background}>
      <View style={styles.container}>
        <Text style={styles.hubName}>{selectedHubId || t('hubName')}</Text>
        <TouchableOpacity onPress={() => navigate(NAVIGATIONS.AddDeviceStack)}>
          {userHasAnyHubInstaller && <View style={{margin: spacing.md}}>
            <IconSvg name={IconName.Plus} size={20} color={palette.green}/>
          </View>}
          {!userHasAnyHubInstaller && <AnimatedGlowingShadow style={{margin: spacing.md}}>
            <IconSvg name={IconName.Plus} size={20} color={palette.green}/>
          </AnimatedGlowingShadow>}
        </TouchableOpacity>
        {!userHasAnyHubInstaller && <AnimatedArrow/>}
      </View>
      <HubTabs {...props}/>
    </ScreenX>
  );

}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  hubName: {...$textWhite, fontSize: fontSize.large, fontWeight: '400'}
});

