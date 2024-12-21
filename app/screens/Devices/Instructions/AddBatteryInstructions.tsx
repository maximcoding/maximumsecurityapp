import React, { useState } from "react";
import { Text, TextStyle, View, ViewStyle } from "react-native";
import { useTranslation } from "react-i18next";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { ImageSvg } from "../../../assets";
import { DividerGradient } from "../../../components/DividerGradient";
import { Button } from "../../../components";
import { CheckboxText } from "../../../components/CheckboxText";
import { navigate } from "../../../navigators";
import { SCREENS } from "../../index";
import {$bottomButton, $screenWithPadding, $textSmallWhite, $textWhite, $underLine} from "../../../shared/styles";
import { palette, spacing } from "../../../theme";
import {Screen} from "../../../components/Screen/Screen.tsx";

export const AddBatteryInstructions = () => {
  const { t } = useTranslation();
  const [doNotShowAgain, setDoNotShowAgain] = useState(false);

  const handleContinue = () => {
    navigate(SCREENS.PressTamperScreen);
  };

  const handleDontShowAgain = () => {
    AsyncStorage.setItem("dontShowAgain", "true");
    setDoNotShowAgain(!doNotShowAgain);
  };

  return (<Screen style={styles.container}>
        <View style={styles.stepContainer}>
          <View style={styles.stepRow}>
            <Text style={styles.stepText}>{t("step1")}:</Text>
            <Text style={styles.descriptionText}>{t("pleaseAddBattery")}</Text>
          </View>

          <View style={styles.imageContainer}>
            <ImageSvg.AddBatteryStep1 />
          </View>
        </View>

        <DividerGradient />

        <View style={styles.stepContainer}>
          <View style={styles.stepRow}>
            <Text style={styles.stepText}>{t("step2")}:</Text>
            <Text numberOfLines={2} style={styles.descriptionTextWithWidth}>
              {t("openTheDevice")}
            </Text>
          </View>

          <View style={styles.imageContainer}>
            <ImageSvg.AddBatteryStep2 />
          </View>
        </View>

        <View style={$bottomButton}>
          <CheckboxText
              style={styles.doNotShow}
              textStyle={styles.checkboxText}
              title={"doNotShowAgain"}
              checked={doNotShowAgain}
              onPress={handleDontShowAgain}
          />
          <Button onPress={handleContinue} title={"continue"} />
        </View>
      </Screen>
  );
};

// Styles
const styles = {
  container: {
    ...$screenWithPadding,
  } as ViewStyle,

  stepContainer: {
    padding: spacing.md,
  } as ViewStyle,

  stepRow: {
    flexDirection: "row",
  } as ViewStyle,

  stepText: {
    ...$textWhite,
    fontWeight: "600",
    paddingHorizontal: spacing.sm,
    letterSpacing: 1,
    lineHeight: 35,
  } as TextStyle,

  descriptionText: {
    ...$textWhite,
  } as TextStyle,

  descriptionTextWithWidth: {
    ...$textWhite,
    width: 200,
    lineHeight: 35,
  } as TextStyle,

  imageContainer: {
    paddingVertical: spacing.md,
    alignItems: "center",
  } as ViewStyle,

  buttonContainer: {
    flex: 1,
    justifyContent: "flex-end",
  } as ViewStyle,

  doNotShow: {
    paddingVertical: spacing.xs,
    color: palette.white,
  } as TextStyle,

  checkboxText: {
    ...$textSmallWhite,
    ...$underLine,
    paddingBottom: 2,
  } as TextStyle,
};
