import {ScreenX} from "./ScreenX";
import {StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {fontSize, palette, spacing} from "../../theme";
import {Avatar} from "../Avatar/Avatar";
import React, {ReactNode} from "react";
import {useTranslation} from "react-i18next";
import {
  $headerHeight,
  $headerTitle,
  $subtitleStyle,
  $textSmall,
  $textSmallWhite,
  $textWhite
} from "../../shared/styles";
import {ImageSvg} from "../../assets";
import {normalize} from "@rneui/themed";

export type ScanScreenProps = {
  headerTitle?: string;
  showScanner?: boolean;
  hasPadding?: boolean;
  onScan?: (data: any) => void;
  title?: string;
  subtitle?: string;
  counter?: number;
  children: ReactNode;
}
export const ScanScreen = (props: ScanScreenProps) => {

  const {showScanner, onScan, children, headerTitle, title, subtitle, hasPadding = true} = props;

  const {t} = useTranslation();

  const handleOnPressScanner = () => {
    const someData = {scanning: 'true'};
    onScan(someData);
  };

  const renderBasket = () => {
    return (<View style={{
      zIndex: 1,
      position: 'absolute',
      bottom: -3,
      right: 20
    }}>
      <ImageSvg.Basket/>
      <Text style={[$textSmallWhite, {
        textAlign: 'center',
        fontSize: fontSize.tiny,
        fontWeight: 'bold',
        right: 2,
        bottom: 23,
      }]}>{props.counter}</Text>
      <Text style={[$textSmallWhite, {
        fontSize: fontSize.tiny,
        bottom: 15,
      }]}>{t('products')}</Text>
    </View>)
  }


  return (<ScreenX preset={'scroll'}>

    <View style={styles.avatarContainer}>
      <Avatar style={styles.avatar}/>
    </View>
    <View style={[styles.container, hasPadding && {paddingHorizontal: spacing.lg}]}>
      {headerTitle && <View style={styles.headerTitle}>
        <Text style={styles.headerTitle}>{t(headerTitle)}</Text>
      </View>}
      {(title || subtitle) && <View style={styles.titleContainer}>
        {title && <Text style={styles.title}>{t(title)}</Text>}
        {subtitle && <Text style={styles.subTitle}>{subtitle}</Text>}
      </View>}
      {showScanner && <TouchableOpacity
        onPress={handleOnPressScanner}
        style={styles.scanner}>
        <View>
          {!!props.counter && renderBasket()}
          <ImageSvg.HubScan/>
        </View>
      </TouchableOpacity>}
      {children}
    </View>

  </ScreenX>)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#404447',
    borderRadius: 8
  },
  avatarContainer: {
    zIndex: 1,
    height: 55,
  },
  avatar: {
    // marginVertical: spacing.sm,
    alignSelf: 'center',
    height: 72,
    width: 72
  },
  scanner: {
    alignSelf: 'center',
    paddingVertical: spacing.md,
  },
  headerTitle: {
    fontSize: normalize(20),
    fontWeight: 'bold',
    letterSpacing: 0.7,
    textAlign: 'center',
    color: palette.white,
    paddingTop: spacing.sm,
  },
  titleContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    height: $headerHeight * 2,
  },
  title: {
    ...$headerTitle,
    color: palette.white,
    fontWeight: '600',
    letterSpacing: 0.5,
    fontSize: normalize(40),
  },
  subTitle: {
    ...$subtitleStyle,
    paddingTop: spacing.xxs,
    alignSelf: 'center',
    textAlign: 'center',
    width: 250,
    color: palette.white,
  }
})

