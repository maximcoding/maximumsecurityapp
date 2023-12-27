import {Text, TextStyle, View, ViewStyle} from "react-native";
import {useTranslation} from "react-i18next";
import {ImageSvg} from "../../../assets";
import {DividerGradient} from "../../../components/DividerGradient";
import {$textWhite, $underLine} from "../../../shared/styles";
import {palette, spacing} from "../../../theme";
import {Button} from "../../../components";
import React, {useState} from "react";
import {navigate} from "../../../navigators";
import {SCREENS} from "../../index";
import {CheckboxText} from "../../../components/CheckboxText";
import AsyncStorage from "@react-native-async-storage/async-storage";


export const AddBatteryInstructions = () => {

  const {t} = useTranslation();

  const [doNotShowAgain, setDoNotShowAgain] = useState(false);

  const handleContinue = () => {
    navigate(SCREENS.InstructionsPressTamper);
  };

  const handleDontShowAgain = () => {
    AsyncStorage.setItem('showInstructions', 'true');
    setDoNotShowAgain(!doNotShowAgain);
  }


  return (<View style={{flex: 1}}>

      <View style={[{padding: spacing.md}]}>

        <View style={[{flexDirection: 'row'}]}>
          <Text style={[$textWhite, {
            fontWeight: '600',
            paddingHorizontal: spacing.sm,
            letterSpacing: 1,
          }]}>{t('step1')}:</Text>
          <Text style={[$textWhite]}>{t('pleaseAddBattery')}</Text>
        </View>

        <View style={{paddingVertical: spacing.xl, alignItems: 'center'}}>
          <ImageSvg.AddBatteryStep1/>
        </View>

      </View>

      <DividerGradient/>

      <View style={[{padding: spacing.md}]}>

        <View style={[{flexDirection: 'row'}]}>
          <Text
            style={[$textWhite, {fontWeight: '600', paddingHorizontal: spacing.sm, letterSpacing: 1, lineHeight: 35}]}>
            {t('step2')}:</Text>

          <Text numberOfLines={2} style={[$textWhite, {width: 200, lineHeight: 35}]}>
            {t('openTheDevice')}
          </Text>

        </View>

        <View style={{paddingVertical: spacing.xl, alignItems: 'center'}}>
          <ImageSvg.AddBatteryStep2/>
        </View>

      </View>


      <View style={$buttons}>
        <CheckboxText
          style={$doNotShow}
          textStyle={[$textWhite, $underLine]}
          title={'doNotShowAgain'}
          checked={doNotShowAgain}
          onPress={handleDontShowAgain}/>
        <Button onPress={handleContinue} title={'continue'}/>
      </View>

    </View>
  )
}

const $doNotShow: TextStyle = {
  paddingVertical: spacing.lg,
  color: palette.white
}
const $buttons: ViewStyle = {
  flex: 1,
  justifyContent: 'flex-end',
}

const $continue: ViewStyle = {
  marginBottom: spacing.md,
}
